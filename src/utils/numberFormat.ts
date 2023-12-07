export function fixNumber(number: number, decimalPlaces: number) {
  if (isNaN(number)) {
    return "Invalid number"
  }
  let formattedNumber: number | string = parseFloat(
    number.toFixed(decimalPlaces)
  )
  formattedNumber = formattedNumber.toString()

  const parts = formattedNumber.split(".")
  if (decimalPlaces > 0 && parts.length === 1) {
    formattedNumber += "."
    for (let i = 0; i < decimalPlaces; i++) {
      formattedNumber += "0"
    }
  }

  return formattedNumber
}
