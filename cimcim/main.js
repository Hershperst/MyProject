const STATE = {
    IDLE: 'idle',
    WALKING: 'walking',
    FALLING: 'falling',
    FLYING: 'flying',
    CRASHING: 'crashing'
};
const FLYING_THRESHOLD = 6;

const stickman = {

    element: null,

    x: 50,
    y: 0,

    velocityX: 0,
    velocityY: 0,

    isDragging: false,
    isJumping: false,

    width: 60,
    height: 60,

    minX: 0,
    maxX: 0,

    groundY: 0,

    gravity: 0.5,
    damping: 0.98,

    moveSpeed: 2,

    direction: 'idle',

    releaseVelocityScale: 0.005,

    state: STATE.IDLE,

    isCrashDelayed: false,
    crashDelayTimer: 0,
    crashType: null
};

const playground = {
    element: null,
    width: 0,
    height: 0,
    groundLevel: 0
};

const mouse = {

    x: 0,
    y: 0,

    velocityX: 0,
    velocityY: 0,

    historyX: [],
    historyY: [],

    sampleInterval: 0.016,
    lastSampleTime: 0
};

function initializeStickman() {

    stickman.element = document.getElementById('stickman');

    playground.element = document.querySelector('.playground');

    playground.width = playground.element.offsetWidth;
    playground.height = playground.element.offsetHeight;

    playground.groundLevel = playground.height - 20;

    stickman.width = stickman.element.offsetWidth;
    stickman.height = stickman.element.offsetHeight;

    stickman.maxX = playground.width - stickman.width;

    stickman.groundY = playground.groundLevel - stickman.height;

    setupEventListeners();

    animate();
}

function setupEventListeners() {

    stickman.element.addEventListener('mousedown',startDragging);

    document.addEventListener('mousemove',onMouseMove);

    document.addEventListener('mouseup',stopDragging);
}

function startDragging(e) {

    e.preventDefault();

    stickman.isDragging = true;

    stickman.velocityX = 0;
    stickman.velocityY = 0;

    changeImage('stickman-holded.gif');
}

function onMouseMove(e) {

    const rect = playground.element.getBoundingClientRect();

    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;

    if (stickman.isDragging) {

        stickman.x = mouse.x - stickman.width / 2;
        stickman.y = mouse.y - stickman.height / 2;

        updatePosition();
    }
}
function stopDragging() {

    if (!stickman.isDragging) return;

    stickman.isDragging = false;

    stickman.velocityX = mouse.velocityX * stickman.releaseVelocityScale;
    stickman.velocityY = mouse.velocityY * stickman.releaseVelocityScale;

    stickman.isJumping = true;

    stickman.state = STATE.FALLING;
}
function updateMouseVelocity() {

    const currentTime = Date.now() / 1000;

    if (currentTime - mouse.lastSampleTime >= mouse.sampleInterval) {

        if (mouse.historyX.length > 0) {

            const prevX = mouse.historyX[mouse.historyX.length - 1];
            const prevY = mouse.historyY[mouse.historyY.length - 1];

            mouse.velocityX = (mouse.x - prevX) / mouse.sampleInterval;
            mouse.velocityY = (mouse.y - prevY) / mouse.sampleInterval;
        }

        mouse.historyX.push(mouse.x);
        mouse.historyY.push(mouse.y);

        if (mouse.historyX.length > 2) {

            mouse.historyX.shift();
            mouse.historyY.shift();
        }

        mouse.lastSampleTime = currentTime;
    }
}
function changeImage(path) {
    if (!stickman.element.src.includes(path)) {
        stickman.element.src = "gifs/"+path;
    }
}
function updatePosition() {

    stickman.element.style.left = stickman.x + 'px';

    stickman.element.style.bottom = (playground.height - stickman.y - stickman.height) + 'px';
}
function updateAirState() {

    if (stickman.state === STATE.CRASHING) {
        return;
    }

    if (!stickman.isJumping) {
        return;
    }

    const absX = Math.abs(stickman.velocityX);

    if (absX > FLYING_THRESHOLD) {

        stickman.state = STATE.FLYING;

        if (stickman.velocityX > 0) {

            changeImage('stickman-flying-right.gif');

        } else {

            changeImage('stickman-flying-left.gif');
        }
    }

    else {

        stickman.state = STATE.FALLING;

        changeImage('stickman-falling.gif');
    }
}
function FlyingJudge(direction) {

    if (Math.abs(stickman.velocityX) < FLYING_THRESHOLD+2) {
        return false;
    }

    stickman.state = STATE.CRASHING;

    stickman.isCrashDelayed = true;

    stickman.crashDelayTimer = 30;

    stickman.crashType = 'wall';

    stickman.velocityX = 0;
    stickman.velocityY = 0;

    if (direction === 'left') {

        changeImage('stickman-crashing-left.gif.gif');

    } else {

        changeImage('stickman-crashing-right.gif.gif');
    }

    return true;
}
function GroundCrashJudge() {

    if (Math.abs(stickman.velocityY) < FLYING_THRESHOLD+4) {
        return false;
    }

    stickman.state = STATE.CRASHING;

    stickman.isCrashDelayed = true;

    stickman.crashDelayTimer = 30;

    stickman.crashType = 'ground';

    stickman.velocityX = 0;
    stickman.velocityY = 0;

    changeImage('stickman-fallcrashing.gif');

    return true;
}
function updateMovement() {

    if (stickman.isDragging || stickman.isJumping || stickman.state === STATE.CRASHING) {
        return;
    }

    if (stickman.direction === 'idle') {

        if (Math.random() > 0.5) {

            stickman.direction = 'right';

        } else {

            stickman.direction = 'left';
        }
    }

    if (stickman.direction === 'right') {

        stickman.velocityX = stickman.moveSpeed;

        stickman.x += stickman.velocityX;

        changeImage('stickman-walking-right.gif');
    }

    else {

        stickman.velocityX = -stickman.moveSpeed;

        stickman.x += stickman.velocityX;

        changeImage('stickman-walking-left.gif');
    }

    if (stickman.x <= stickman.minX) {

        stickman.x = stickman.minX;

        stickman.direction = 'right';
    }

    if (stickman.x >= stickman.maxX) {

        stickman.x = stickman.maxX;

        stickman.direction = 'left';
    }

    stickman.y = stickman.groundY;
}
function updatePhysics() {

    if (stickman.isDragging || !stickman.isJumping || stickman.isCrashDelayed) {
        return;
    }

    updateAirState();

    stickman.velocityY += stickman.gravity;

    stickman.velocityX *= stickman.damping;
    stickman.velocityY *= stickman.damping;

    stickman.x += stickman.velocityX;
    stickman.y += stickman.velocityY;

    if (stickman.x < stickman.minX) {

        stickman.x = stickman.minX;

        const crashed = FlyingJudge('left');

        if (!crashed) {
            stickman.velocityX = 0;
        }
    }

    if (stickman.x > stickman.maxX) {

        stickman.x = stickman.maxX;

        const crashed = FlyingJudge('right');

        if (!crashed) {
            stickman.velocityX = 0;
        }
    }

    if (stickman.y < 0) {

        stickman.y = 0;
        stickman.velocityY = 0;
    }

    if (stickman.y > stickman.groundY) {

        stickman.y = stickman.groundY;

        const crashed = GroundCrashJudge();

        if (!crashed) {

            stickman.velocityY = 0;

            stickman.isJumping = false;

            stickman.state = STATE.IDLE;

            if (stickman.velocityX > 0.1) {

                changeImage('stickman-walking-right.gif');

            }
            else if (stickman.velocityX < -0.1) {

                changeImage('stickman-walking-left.gif');

            }
            else {

                changeImage('stickman-standing.png');
            }
        }
    }

    updatePosition();
}
function animate() {

    updateMouseVelocity();

    if (stickman.isCrashDelayed) {

        stickman.crashDelayTimer--;

        if (stickman.crashDelayTimer <= 0) {

            stickman.isCrashDelayed = false;

            if (stickman.crashType === 'wall') {

                stickman.state = STATE.FALLING;

                stickman.velocityY = 2;
            }
            else {

                stickman.state = STATE.IDLE;

                stickman.isJumping = false;

                changeImage('stickman-standing.png');
            }
        }

        requestAnimationFrame(animate);
        return;
    }

    updatePhysics();

    updateMovement();

    updatePosition();

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded',initializeStickman);