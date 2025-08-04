const hour_array = [
    'hours/0.png',
    'hours/1.png',
    'hours/2.png',
    'hours/3.png',
    'hours/4.png',
    'hours/5.png',
    'hours/6.png',
    'hours/7.png',
    'hours/8.png',
    'hours/9.png',
];
const logger = Logger.getLogger('watchface');


try {
    ((() => {
        const __$$app$$__ = __$$hmAppManager$$__.currentApp;
        const __$$module$$__ = __$$app$$__.current;

        __$$module$$__.module = DeviceRuntimeCore.WatchFace({
            init_view() {
                // background
                hmUI.createWidget(hmUI.widget.IMG, {
                    x: 0,
                    y: 0,
                    w: 390,
                    h: 460,
                    src: 'background.png',
                    show_level: hmUI.show_level.ONLY_NORMAL
                });
                // time main
                hmUI.createWidget(hmUI.widget.IMG_TIME, {
                    hour_zero: 1,
                    hour_startX: 15,
                    hour_startY: 135,
                    hour_array: hour_array,
                    hour_space: 5,
                    hour_align: hmUI.align.LEFT,
                    minute_zero: 1,
                    minute_startX: 210,
                    minute_startY: 135,
                    minute_array: hour_array,
                    minute_space: 5,
                    minute_align: hmUI.align.RIGHT,
                    minute_follow: 0,
                    enable: false,
                    show_level: hmUI.show_level.ONLY_NORMAL
                });
            },
            onInit() {
                logger.log('calendar init invoke');
            },
            build() {
                this.init_view();
                logger.log('calendar on ready invoke');
            },
            onDestroy() {
                logger.log('calendar on destroy invoke');
            }
        });
    })());
} catch (e) {
    console.log('Mini Program Error', e);
    e && e.stack && e.stack.split(/\n/).forEach(i => console.log('error stack', i));
}

