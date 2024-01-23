import moment from "moment";
import "moment/locale/id";

export const fullMonth = (date?: string) => {
  if (date) {
    return moment(date).format("LL");
  }
  return moment().format("LL");
};

export const shortMonth = (date?: string) => {
  if (date) {
    return moment(date).format("ll");
  }
  return moment().format("ll");
};

export const findTimeDiff = (
  date?: string,
  unitTime?: moment.unitOfTime.Diff
) => {
  if (date) {
    return moment().diff(moment(date), unitTime ?? "hours");
  }
  return moment().diff(moment(), unitTime ?? "hours");
};

export const convertEpoch = (epoch?: number) => {
  if (epoch) {
    const updatedAtDate = new Date(epoch);
    return moment(updatedAtDate).format("ll");
  }
  return moment().format("ll");
};

export const getMoment = (date?: string) => {
  return moment(date);
};
