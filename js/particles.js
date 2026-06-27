/**
 * Premium Armenia Tours - Canvas Particles Module
 * Neon green drifting glass orb/particle system with soft interactive repulsion physics.
 */

const PARTICLES_ENABLED = true;

// const ParticlesModule = (() => {
//   let canvas = null;
//   let ctx = null;
//   let particles = [];
//   let animationId = null;
//   let mouse = { x: null, y: null, targetX: null, targetY: null, radius: 150 };
//   let isResizing = false;

//   class Particle {
//     constructor(w, h) {
//       this.canvasWidth = w;
//       this.canvasHeight = h;
//       this.x = Math.random() * w;
//       this.y = Math.random() * h;
//       this.radius = Math.random() * 2 + 1; // Sizes 1px to 3px for crisp sharp look
      
//       // Drift diagonally (mainly bottom-left to top-right with clear vector of motion)
//       this.vx = Math.random() * 0.4 + 0.2; 
//       this.vy = -(Math.random() * 0.4 + 0.2); 

//       this.alpha = Math.random() * 0.5 + 0.3; // 30% to 80% transparency
//       this.color = "0, 255, 157"; // Neon green (#00ff9d) RGB representation

//       // Physics variables for soft repulsion
//       this.fx = 0;
//       this.fy = 0;
//       this.friction = 0.95; // Inertia friction
//     }

//     update() {
//       // Apply repulsion physics from mouse/touch
//       if (mouse.x !== null && mouse.y !== null) {
//         const dx = this.x - mouse.x;
//         const dy = this.y - mouse.y;
//         const distance = Math.sqrt(dx * dx + dy * dy);

//         if (distance < mouse.radius) {
//           // Calculate force inversely proportional to distance
//           const force = (mouse.radius - distance) / mouse.radius;
//           const angle = Math.atan2(dy, dx);
          
//           // Add soft acceleration force
//           this.fx += Math.cos(angle) * force * 1.5;
//           this.fy += Math.sin(angle) * force * 1.5;
//         }
//       }

//       // Apply friction and add force to velocity
//       this.fx *= this.friction;
//       this.fy *= this.friction;

//       this.x += this.vx + this.fx;
//       this.y += this.vy + this.fy;

//       // Wrap around screen boundaries smoothly
//       if (this.x < -10) this.x = this.canvasWidth + 10;
//       if (this.x > this.canvasWidth + 10) this.x = -10;
//       if (this.y < -10) this.y = this.canvasHeight + 10;
//       if (this.y > this.canvasHeight + 10) this.y = -10;
//     }

//     draw() {
//       // Drawing sharp filled circles is extremely performant compared to radial gradients
//       ctx.beginPath();
//       ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
//       ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
//       ctx.fill();
//     }

//     resize(w, h) {
//       this.canvasWidth = w;
//       this.canvasHeight = h;
//     }
//   }

//   function handleMouseMove(e) {
//     mouse.targetX = e.clientX;
//     mouse.targetY = e.clientY;
//   }

//   function handleMouseLeave() {
//     mouse.targetX = null;
//     mouse.targetY = null;
//   }

//   function handleTouchStart(e) {
//     if (e.touches.length > 0) {
//       mouse.targetX = e.touches[0].clientX;
//       mouse.targetY = e.touches[0].clientY;
//     }
//   }

//   function handleTouchMove(e) {
//     if (e.touches.length > 0) {
//       mouse.targetX = e.touches[0].clientX;
//       mouse.targetY = e.touches[0].clientY;
//     }
//   }

//   function handleTouchEnd() {
//     mouse.targetX = null;
//     mouse.targetY = null;
//   }

//   function animate() {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     // Smoothly interpolate mouse coordinates for a softer attraction/repulsion feel
//     if (mouse.targetX !== null && mouse.targetY !== null) {
//       if (mouse.x === null) {
//         mouse.x = mouse.targetX;
//         mouse.y = mouse.targetY;
//       } else {
//         mouse.x += (mouse.targetX - mouse.x) * 0.12;
//         mouse.y += (mouse.targetY - mouse.y) * 0.12;
//       }
//     } else {
//       mouse.x = null;
//       mouse.y = null;
//     }

//     for (let i = 0; i < particles.length; i++) {
//       particles[i].update();
//       particles[i].draw();
//     }

//     animationId = requestAnimationFrame(animate);
//   }

//   function handleResize() {
//     if (isResizing) return;
//     isResizing = true;
//     setTimeout(() => {
//       if (canvas) {
//         canvas.width = window.innerWidth;
//         canvas.height = window.innerHeight;
//         particles.forEach(p => p.resize(canvas.width, canvas.height));
//       }
//       isResizing = false;
//     }, 200);
//   }

//   return {
//     init: () => {
//       if (!PARTICLES_ENABLED) return;
      
//       // Look for or create canvas
//       canvas = document.getElementById("particles-canvas");
//       if (!canvas) {
//         canvas = document.createElement("canvas");
//         canvas.id = "particles-canvas";
//         // Fixed positioning under everything
//         Object.assign(canvas.style, {
//           position: "fixed",
//           top: "0",
//           left: "0",
//           width: "100vw",
//           height: "100vh",
//           pointerEvents: "none",
//           zIndex: "1" // Under interactive cards but above basic backgrounds
//         });
//         document.body.prepend(canvas);
//       }

//       ctx = canvas.getContext("2d");
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;

//       // Populate a rich, optimized starfield of 95 crisp, responsive particles
//       const count = 95;
//       particles = [];
//       for (let i = 0; i < count; i++) {
//         particles.push(new Particle(canvas.width, canvas.height));
//       }

//       // Event listeners for hover/touch repulsion
//       window.addEventListener("mousemove", handleMouseMove);
//       window.addEventListener("mouseleave", handleMouseLeave);
//       window.addEventListener("touchstart", handleTouchStart, { passive: true });
//       window.addEventListener("touchmove", handleTouchMove, { passive: true });
//       window.addEventListener("touchend", handleTouchEnd);
//       window.addEventListener("resize", handleResize);

//       animate();
//       console.log(`[Particles] Initialized with ${count} drift elements.`);
//     },

//     destroy: () => {
//       if (animationId) {
//         cancelAnimationFrame(animationId);
//       }
//       window.removeEventListener("mousemove", handleMouseMove);
//       window.removeEventListener("mouseleave", handleMouseLeave);
//       window.removeEventListener("touchstart", handleTouchStart);
//       window.removeEventListener("touchmove", handleTouchMove);
//       window.removeEventListener("touchend", handleTouchEnd);
//       window.removeEventListener("resize", handleResize);
      
//       if (canvas && canvas.parentNode) {
//         canvas.parentNode.removeChild(canvas);
//       }
//       canvas = null;
//       ctx = null;
//       particles = [];
//       console.log("[Particles] Destroyed system.");
//     }
//   };
// })();

const ParticlesModule = (() => {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let animationId = null;
  let isResizing = false;

  const clickEffect = {
    x: 0,
    y: 0,
    radius: 180,
    active: false
  };

  class Particle {
    constructor(w, h) {
      this.canvasWidth = w;
      this.canvasHeight = h;

      this.x = Math.random() * w;
      this.y = Math.random() * h;

      this.radius = Math.random() * 2 + 1;

      // Диагональный дрейф
      this.vx = Math.random() * 0.4 + 0.2;
      this.vy = -(Math.random() * 0.4 + 0.2);

      this.alpha = Math.random() * 0.5 + 0.3;
      this.color = "0, 255, 157";

      this.fx = 0;
      this.fy = 0;

      this.friction = 0.95;
    }

    update() {

      if (clickEffect.active) {

        const dx = this.x - clickEffect.x;
        const dy = this.y - clickEffect.y;

        const distance =
          Math.sqrt(dx * dx + dy * dy);

        if (
          distance < clickEffect.radius &&
          distance > 0
        ) {

          const force =
            (clickEffect.radius - distance) /
            clickEffect.radius;

          const angle =
            Math.atan2(dy, dx);

          this.fx +=
            Math.cos(angle) *
            force *
            8;

          this.fy +=
            Math.sin(angle) *
            force *
            8;
        }
      }

      this.fx *= this.friction;
      this.fy *= this.friction;

      this.x += this.vx + this.fx;
      this.y += this.vy + this.fy;

      // Зацикливание

      if (this.x < -10)
        this.x = this.canvasWidth + 10;

      if (this.x > this.canvasWidth + 10)
        this.x = -10;

      if (this.y < -10)
        this.y = this.canvasHeight + 10;

      if (this.y > this.canvasHeight + 10)
        this.y = -10;
    }

    draw() {
      ctx.beginPath();

      ctx.fillStyle =
        `rgba(${this.color}, ${this.alpha})`;

      ctx.arc(
        this.x,
        this.y,
        this.radius,
        0,
        Math.PI * 2
      );

      ctx.fill();
    }

    resize(w, h) {
      this.canvasWidth = w;
      this.canvasHeight = h;
    }
  }

  function createImpulse(x, y) {

    clickEffect.x = x;
    clickEffect.y = y;

    clickEffect.active = true;

    setTimeout(() => {
      clickEffect.active = false;
    }, 400);
  }

  function handleClick(e) {
    createImpulse(
      e.clientX,
      e.clientY
    );
  }

  function handleTouchStart(e) {

    if (!e.touches.length) return;

    createImpulse(
      e.touches[0].clientX,
      e.touches[0].clientY
    );
  }

  function animate() {

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    for (let i = 0; i < particles.length; i++) {

      particles[i].update();
      particles[i].draw();
    }

    animationId =
      requestAnimationFrame(animate);
  }

  function handleResize() {

    if (isResizing) return;

    isResizing = true;

    setTimeout(() => {

      if (!canvas) {
        isResizing = false;
        return;
      }

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      particles.forEach(p =>
        p.resize(
          canvas.width,
          canvas.height
        )
      );

      isResizing = false;

    }, 200);
  }

  return {

    init: () => {

      if (!PARTICLES_ENABLED)
        return;

      canvas =
        document.getElementById(
          "particles-canvas"
        );

      if (!canvas) {

        canvas =
          document.createElement(
            "canvas"
          );

        canvas.id =
          "particles-canvas";

        Object.assign(
          canvas.style,
          {
            position: "fixed",
            top: "0",
            left: "0",
            width: "100vw",
            height: "100vh",
            pointerEvents: "none",
            zIndex: "1"
          }
        );

        document.body.prepend(canvas);
      }

      ctx =
        canvas.getContext("2d");

      canvas.width =
        window.innerWidth;

      canvas.height =
        window.innerHeight;

      const count = 95;

      particles = [];

      for (
        let i = 0;
        i < count;
        i++
      ) {

        particles.push(
          new Particle(
            canvas.width,
            canvas.height
          )
        );
      }

      window.addEventListener(
        "click",
        handleClick
      );

      window.addEventListener(
        "touchstart",
        handleTouchStart,
        { passive: true }
      );

      window.addEventListener(
        "resize",
        handleResize
      );

      animate();

      console.log(
        `[Particles] Initialized with ${count} particles`
      );
    },

    destroy: () => {

      if (animationId) {
        cancelAnimationFrame(
          animationId
        );
      }

      window.removeEventListener(
        "click",
        handleClick
      );

      window.removeEventListener(
        "touchstart",
        handleTouchStart
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      if (
        canvas &&
        canvas.parentNode
      ) {
        canvas.parentNode.removeChild(
          canvas
        );
      }

      canvas = null;
      ctx = null;
      particles = [];

      console.log(
        "[Particles] Destroyed system"
      );
    }
  };

})();