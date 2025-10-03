import { DateTime } from "luxon";

const now= DateTime.now();

function withDaySuffix(day) {
    if(day % 10 ===1 && day % 100 !==11) return day +"st";
    if(day % 10 ===2 && day % 100 !==12) return day +"nd";
    if(day % 10 ===3 && day % 100 !==13) return day +"rd";
    return day + "th";
}

console.log("DD-MM-YYYY:", now.toFormat("dd-MM-yyyy"));
console.log("MMM Do YY:", `${now.toFormat("MMM")} ${withDaySuffix(now.day)} ${now.toFormat("yy")}`);
console.log("dddd:", now.toFormat("cccc"));