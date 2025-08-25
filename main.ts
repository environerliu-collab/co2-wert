input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.showNumber(SCD40.get_co2(), 500)
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    if (SCD40.get_temperature(SCD40.SCD40_T_UNIT.C) > 35) {
        music.play(music.stringPlayable("C5 B A G F E D C ", 394), music.PlaybackMode.UntilDone)
    }
})
