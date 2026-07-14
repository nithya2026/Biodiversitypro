/*==================================================
        BIODIVERSITY EXPLORER PRO
        DIGITAL ENCYCLOPEDIA
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const bookElement = document.getElementById("book");

    if (!bookElement) return;

    /*==============================================
            CREATE PAGEFLIP BOOK
    ==============================================*/

    const pageFlip = new St.PageFlip(bookElement, {

        width:325,
        height:460,

        minWidth:280,
        maxWidth:650,

        minHeight:380,
        maxHeight:460,

        size: "stretch",

        minWidth: 320,
        maxWidth: 900,

        minHeight: 420,
        maxHeight: 650,

        showCover: true,

        mobileScrollSupport: true,

        drawShadow: true,

        flippingTime: 900,

        maxShadowOpacity: 0.5,

        autoSize: true,

        usePortrait: true

    });

    pageFlip.loadFromHTML(

        document.querySelectorAll(".page")

    );

    /*==============================================
                AUTO PAGE TURN
    ==============================================*/

    let autoFlip = startAutoFlip();

    function startAutoFlip() {

        return setInterval(() => {

            if (pageFlip.getCurrentPageIndex() < pageFlip.getPageCount() - 1) {

                pageFlip.flipNext();

            } else {

                pageFlip.flip(0);

            }

        }, 6000);

    }

    /*==============================================
            STOP AUTO ON USER ACTION
    ==============================================*/

    function stopAutoFlip() {

        if (autoFlip) {

            clearInterval(autoFlip);

            autoFlip = null;

        }

    }

    bookElement.addEventListener("click", stopAutoFlip);

    bookElement.addEventListener("touchstart", stopAutoFlip);

    /*==============================================
            KEYBOARD SUPPORT
    ==============================================*/

    document.addEventListener("keydown", (event) => {

        switch (event.key) {

            case "ArrowRight":

                stopAutoFlip();

                pageFlip.flipNext();

                break;

            case "ArrowLeft":

                stopAutoFlip();

                pageFlip.flipPrev();

                break;

            case "Home":

                stopAutoFlip();

                pageFlip.flip(0);

                break;

            case "End":

                stopAutoFlip();

                pageFlip.flip(pageFlip.getPageCount() - 1);

                break;

        }

    });

    /*==============================================
            PAGE CHANGE LOG
    ==============================================*/

    pageFlip.on("flip", (e) => {

        console.log("Current Page:", e.data);

    });

    /*==============================================
            WINDOW RESIZE
    ==============================================*/

    window.addEventListener("resize", () => {

        pageFlip.update();

    });

});

const pageFlip = new St.PageFlip(document.getElementById("book"), {

    width:325,
    height:460,

    minWidth:300,
    maxWidth:650,

    minHeight:420,
    maxHeight:460,

    size:"stretch",

    autoSize:true,

    showCover:true,

    usePortrait:true,

    mobileScrollSupport:true,

    drawShadow:true,

    flippingTime:900,

    maxShadowOpacity:0.5

});