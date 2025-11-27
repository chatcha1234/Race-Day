let raceNumber = Math.floor(Math.random() * 1000);

const registeredEarly = false;
const age = 18;

if (age>18 && registeredEarly){
  raceNumber += 1000;
}
if (age>18 && registeredEarly) {
  console.log(`Your race at 9:30 and race number is: ${raceNumber}`);
}else if (age>18 && registeredEarly === false) {
  console.log(`Your race at 11:00 and race number is: ${raceNumber}`);
}else if(age<18){
    console.log(`Your race at 12:30 and race number is: ${raceNumber}`);
}else if(age ===18){
    console.log(`Please see the registration desk: ${raceNumber}`);
}