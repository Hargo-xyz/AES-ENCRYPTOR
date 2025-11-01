class TrueFocus {
    constructor({
        containerSelector,
        sentence = "True Focus",
        manualMode = false,
        blurAmount = 5,
        borderColor = "lime",
        glowColor = "rgba(0, 255, 0, 0.6)",
        animationDuration = 500,
        pauseBetweenAnimations = 1000
    }) {
        this.container = document.querySelector(containerSelector);
        this.sentence = sentence;
        this.words = sentence.split(" ");
        this.manualMode = manualMode;
        this.blurAmount = blurAmount;
        this.borderColor = borderColor;
        this.glowColor = glowColor;
        this.animationDuration = animationDuration;
        this.pauseBetweenAnimations = pauseBetweenAnimations;
        this.currentIndex = 0;
        this.lastActiveIndex = null;

        this.wordElements = [];
        this.focusBox = null;
        this.interval = null;

        this.init();
    }

    init() {
        if (!this.container) return console.error("TrueFocus: container not found.");

        // Buat span per kata
        this.container.classList.add("relative", "flex", "gap-4", "justify-center", "items-center", "flex-wrap");
        this.words.forEach((word, i) => {
            const span = document.createElement("span");
            span.textContent = word;
            span.className = "relative text-[3rem] font-black cursor-pointer transition-all";
            span.style.filter = `blur(${this.blurAmount}px)`;
            span.style.transition = `filter ${this.animationDuration / 1000}s ease`;
            this.container.appendChild(span);
            this.wordElements.push(span);

            if (this.manualMode) {
                span.addEventListener("mouseenter", () => this.handleMouseEnter(i));
                span.addEventListener("mouseleave", () => this.handleMouseLeave());
            }
        });

        // Buat focus box
        this.focusBox = document.createElement("div");
        this.focusBox.className = "absolute top-0 left-0 pointer-events-none";
        this.focusBox.style.position = "absolute";
        this.focusBox.style.transition = `all ${this.animationDuration / 1000}s ease`;
        this.container.appendChild(this.focusBox);

        // Tambahkan corner borders
        ["top-left", "top-right", "bottom-left", "bottom-right"].forEach(pos => {
            const corner = document.createElement("span");
            corner.className = `absolute w-4 h-4 border-[3px] rounded-[3px] ${this.cornerClass(pos)}`;
            corner.style.borderColor = this.borderColor;
            corner.style.filter = `drop-shadow(0 0 4px ${this.glowColor})`;
            this.focusBox.appendChild(corner);
        });

        this.updateFocusBox();
        if (!this.manualMode) {
            this.startAutoFocus();
        }
    }

    cornerClass(pos) {
        switch (pos) {
            case "top-left": return "top-[-10px] left-[-10px] border-r-0 border-b-0";
            case "top-right": return "top-[-10px] right-[-10px] border-l-0 border-b-0";
            case "bottom-left": return "bottom-[-10px] left-[-10px] border-r-0 border-t-0";
            case "bottom-right": return "bottom-[-10px] right-[-10px] border-l-0 border-t-0";
            default: return "";
        }
    }

    startAutoFocus() {
        this.interval = setInterval(() => {
            this.currentIndex = (this.currentIndex + 1) % this.words.length;
            this.updateFocusBox();
        }, this.animationDuration + this.pauseBetweenAnimations);
    }

    stopAutoFocus() {
        if (this.interval) clearInterval(this.interval);
    }

    handleMouseEnter(index) {
        if (this.manualMode) {
            this.lastActiveIndex = this.currentIndex;
            this.currentIndex = index;
            this.updateFocusBox();
        }
    }

    handleMouseLeave() {
        if (this.manualMode) {
            this.currentIndex = this.lastActiveIndex;
            this.updateFocusBox();
        }
    }

    updateFocusBox() {
        if (!this.wordElements[this.currentIndex]) return;
        const active = this.wordElements[this.currentIndex];
        const parentRect = this.container.getBoundingClientRect();
        const rect = active.getBoundingClientRect();

        const x = rect.left - parentRect.left;
        const y = rect.top - parentRect.top;
        const width = rect.width;
        const height = rect.height;

        this.focusBox.style.left = `${x - 10}px`;
        this.focusBox.style.top = `${y - 10}px`;
        this.focusBox.style.width = `${width + 20}px`;
        this.focusBox.style.height = `${height + 20}px`;

        // Blur dan unblur efek
        this.wordElements.forEach((w, i) => {
            w.style.filter = i === this.currentIndex ? "blur(0px)" : `blur(${this.blurAmount}px)`;
        });
    }
}

// === Cara Pakai ===
// Tambahkan elemen di HTML kamu:
// <div id="trueFocus"></div>
//
// Lalu inisialisasi:
document.addEventListener("DOMContentLoaded", () => {
    new TrueFocus({
        containerSelector: "#trueFocus",
        sentence: "Encryptor & Decryptor",
        borderColor: "#5227ff",
        glowColor: "rgba(82,39,255,0.7)",
        manualMode: false,
        blurAmount: 5,
        animationDuration: 500,
        pauseBetweenAnimations: 1000
    });
});
