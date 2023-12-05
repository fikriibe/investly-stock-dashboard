import moment from "moment"
import "moment/locale/id"

export const fullMonth = (date?: string) => {
  if (date) {
    return moment(date).format("LL")
  }
  return moment().format("LL")
}
