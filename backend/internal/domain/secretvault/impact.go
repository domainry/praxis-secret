package secretvault

import "time"

const GrantWarningWindow = 6 * time.Hour

type Consumer struct {
	Purpose       string
	ConnectionKey string
	RouteKey      string
}
type GrantImpact struct {
	Count      int
	Expiring   int
	Failed     int
	Stale      int
	NextExpiry time.Time
	Examples   []Consumer
}
type GrantReview struct {
	BySecret map[string]GrantImpact
	Warnings int
}

func (r *GrantReview) Observe(metadata map[string]int64, id string, version int64, c Consumer, expires time.Time, renew, failed bool, now time.Time) {
	overdue := !expires.After(now)
	warning := !renew && !overdue && !expires.After(now.Add(GrantWarningWindow))
	failure := renew && failed && overdue
	if warning || failure {
		r.Warnings++
	}
	current, onPage := metadata[id]
	if !onPage || overdue && !renew {
		return
	}
	impact := r.BySecret[id]
	impact.Count++
	if warning {
		impact.Expiring++
		if impact.NextExpiry.IsZero() || expires.Before(impact.NextExpiry) {
			impact.NextExpiry = expires
		}
	}
	if failure {
		impact.Failed++
	}
	if version != current {
		impact.Stale++
	}
	if len(impact.Examples) < 3 {
		unique := true
		for _, other := range impact.Examples {
			if other == c {
				unique = false
				break
			}
		}
		if unique {
			impact.Examples = append(impact.Examples, c)
		}
	}
	r.BySecret[id] = impact
}
