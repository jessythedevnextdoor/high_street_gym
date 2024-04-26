export function formattedTime(classTime) {
    const timeParts = classTime.split(':')
    let hours = parseInt(timeParts[0])
    const minutes = timeParts[1]
    const ampm = hours >= 12 ? 'PM' : 'AM'
    hours = hours % 12 || 12
    return `${hours}:${minutes} ${ampm}`
}

export function getFormattedDate(date) {
    return date.toLocaleDateString('en-au', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  export function getDayOfWeek(date) {
    return new Date(date).toLocaleDateString('en-au', { weekday: 'long' });
}