input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.showNumber(SCD40.get_co2(), 300)
})
