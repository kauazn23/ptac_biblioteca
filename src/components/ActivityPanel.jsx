import { useEffect, useRef, useState } from "react";
import { subscribe } from "../lib/eventBus";

function ActivityPanel(){
    const[activities, setActivities] = useState([])
    const nextId = useRef(0)

    useEffect(() => {
        function handleActivity(message) {
            const activity = {
                id: nextId.current,
                message,
            }
            nextId.current += 1

            setActivities((currentActivities) => [activity, ...currentActivities].slice(0, 5),
        )
        }

        const unsubscribe = subscribe(handleActivity)
        return unsubscribe
    }, [])

return(
    <section aria-labelledby="activity-heading"
    aria-live="polite"
    className="mb-8 rounded-xl border border-slate-200 bg-white p-5 dark:bg-slate-900">
        <h2 id="activity-heading"
        className="texxt-lg font-semibold text-slate-900 dark:text-white">
            Atividade recente
        </h2>

        {activities.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Ainda não há atividades
            </p>
        ) : (
            <ul className="mt-3 space-y-2">
                {activities.map((activity) => (
                    <li key={activity.id}
                    className="text-sm text-slate-700 dark:text-slate-300">
                        {activity.message}
                    </li>
                ))}
            </ul>
        )}
    </section>
)
}

export default ActivityPanel