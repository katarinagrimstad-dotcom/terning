let terning = 0
input.onGesture(Gesture.Shake, function () {
    terning = randint(1, 6)
    for (let index = 0; index < 4; index++) {
        basic.showNumber(terning)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
})
