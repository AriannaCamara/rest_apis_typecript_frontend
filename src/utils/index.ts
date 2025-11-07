export function formatCurrency(amount: number) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency:'USD'
    }).format(amount)
}

// funcion para convertir a string
export function toBoolean(str: string) {
    return str.toLowerCase() === "true"
}