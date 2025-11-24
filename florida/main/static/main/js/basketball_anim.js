class BasketballAnimation {
    constructor() {
        this.ball = document.getElementById('scrollBasketball');
        this.contentStart = document.getElementById('start_anim');
        this.targetBlock = document.getElementById('footer');
        this.lastScrollY = window.scrollY;
        this.rotation = 0;
        this.animationStarted = false;
        this.ballVisible = true;
        this.wasTouching = false;
        this.start();
    }

    start() {
        this.ball.style.opacity = '0';
        window.addEventListener('scroll', () => {
            this.onScroll();
        });
    }

    onScroll() {
        const currentScrollY = window.scrollY;

        // Проверяем, доскроллили ли до контента
        const contentRect = this.contentStart.getBoundingClientRect();
        const contentVisible = contentRect.top < window.innerHeight;

        if (contentVisible && !this.animationStarted) {
            this.startAnimation();
            this.animationStarted = true;
            this.ballVisible = true;
        }

        if (this.animationStarted) {
            this.updateAnimation(currentScrollY);
            this.checkBallTouch();
        }

        this.lastScrollY = currentScrollY;
    }

    startAnimation() {
        this.ball.style.opacity = '1';
        this.ball.style.left = '110vw';
        this.ball.style.top = '110vh';
    }

    checkBallTouch() {
        const ballRect = this.ball.getBoundingClientRect();
        const targetRect = this.targetBlock.getBoundingClientRect();

        // Проверяем пересечение мяча и целевого блока
        const isTouching = !(
            ballRect.right < targetRect.left ||
            ballRect.left > targetRect.right ||
            ballRect.bottom < targetRect.top ||
            ballRect.top > targetRect.bottom
        );

        if (isTouching && !this.wasTouching) {
            this.ball.style.opacity = '0';
            this.ballVisible = false;
            this.wasTouching = true;
        }
        if (!isTouching && this.wasTouching) {
            // Мяч только что вышел из блока - показываем
            this.ball.style.opacity = '1';
            this.ballVisible = true;
            this.wasTouching = false;
        }
        else if (!isTouching && !this.wasTouching && !this.ballVisible) {
            // Мяч не касается и не касался, но скрыт - показываем
            this.ball.style.opacity = '1';
            this.ballVisible = true;
        }
    }



    updateAnimation(currentScrollY) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

        // Вычисляем прогресс скролла ОТНОСИТЕЛЬНО НАЧАЛА КОНТЕНТА
        const contentStartScroll = this.contentStart.offsetTop;
        const relativeScroll = Math.max(0, currentScrollY - contentStartScroll);
        const relativeMaxScroll = maxScroll - contentStartScroll;
        const scrollProgress = relativeMaxScroll > 0 ? relativeScroll / relativeMaxScroll : 0;

        // Диагональное движение
        const startLeft = 100;
        const endLeft = 0;
        const startTop = 90;
        const endTop = 10;

        const ballLeft = startLeft + (endLeft - startLeft) * scrollProgress;

        // Параболическая траектория (вверх-вниз)
        const ballTop = this.calculateTrajectory(scrollProgress, startTop, endTop);

        // Вращение
        const scrollDelta = currentScrollY - this.lastScrollY;
        this.rotation += scrollDelta * 0.1;

        // Применяем изменения
        this.ball.style.left = ballLeft + 'vw';
        this.ball.style.top = ballTop + 'vh';
        this.ball.style.transform = 'rotate(' + this.rotation + 'deg)';
    }

    calculateTrajectory(progress, start, end) {
        // Простая парабола: вверх потом вниз
        const parabola = -4 * Math.pow(progress - 0.5, 2) + 1;
        return start + (end - start) * parabola;
    }
}

// Запускаем при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new BasketballAnimation();
});