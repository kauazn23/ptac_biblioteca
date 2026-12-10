const listeners = new Set()

export function subscribe(listener) {
    listeners.add(listener)

    return () => {
        listeners.delete(listener)
    }
}

export function emitActivity(message){
    listeners.forEach((listener) => listener(message))
}