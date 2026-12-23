//เพิ่มเติม ตัวแปรและขชนิดข้อมูล
console.log('Hello World')

let score = 70

score = 85
console.log('score:', score)
const course = '02739241'
console.log('course:', course)

console.log(typeof 24)
console.log(typeof '24')
console.log(typeof true)
console.log(typeof [85, 72, 92])
console.log(typeof { name: 'Mike' })
let nothing
console.log(typeof nothing)

//เพิ่มเติม 1 operatorและข้อความ
const a = 12
const b = 5
console.log(a + b, a - b, a * b, a / b, a % b)
console.log(2 + 3 * 4)
console.log((2 + 3) * 4)
console.log(2 * (12 - 5) / 2)

const frist = 'mike'
const last = 'test'
console.log(frist + ' ' + last)
console.log(`สวัสดี ${frist} ${last}`)

const x = '1'
const y = '2'
console.log(x + y)
console.log(Number(x) + Number(y))

//เพิ่มเติม 2 เงื่อนไข
console.log(5 == '5', 5 === '5')

const age = 20
const hasCard = false
console.log(age >= 18 && hasCard, age >= 18 || hasCard, !hasCard)
const nikename = ''
if (!nikename) {
    console.log('ยังไม่ได้ใส่ชื่อเล่น')
}

const calculateGraade = (point) => {
    if (point >= 90) {
        return 'A'
    } else if (point >= 80) {
        return 'B'
    } else if (point >= 70) {
        return 'C'
    } else if (point >= 60) {
        return 'D'
    } else {
        return 'F'
    }
}
console.log(95, calculateGraade(95))
console.log(80, calculateGraade(80))
console.log(79, calculateGraade(79))
console.log(60, calculateGraade(60))
console.log(59, calculateGraade(59))

const day = 2
switch (day) {
    case 1:
        console.log('Monday')
        break
    case 2:
        console.log('Tuesday')
        break
    case 3:
        console.log('Wednesday')
        break
    default:
        console.log('Invalid day')
}
//เพิ่มเติม 3 ลูป
let round = 0
while (round < 3) {
    console.log('round:', round)
    round++
}

for (let n = 1; n < 12; n++) {
    console.log(`2 x ${n} = ${2 * n}`)
}

let evenCout = 0
for (let n = 1; n <= 20; n++) {
    if (n % 2 === 0) {
        evenCout++
    }
}
console.log('เลขคู่ 1-20 มี', evenCout, 'ตัว')
