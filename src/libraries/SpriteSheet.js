function SpriteSheet(src, timePerFrame, numberOfFrames, endAtLast = false) {
  this.image = new Image();
  this.image.src = src;
  this.timePerFrame = timePerFrame; //time in(ms) given to each frame
  this.numberOfFrames = numberOfFrames || 1; //number of frames(sprites) in the spritesheet, default 1
  this.endAtLast = endAtLast;
  this.frameIndex = 0;
  this.lastUpdate = Date.now();

  this.completedOnce = false;

  this.startedAt = 0;

  //to update
  this.update = function () {
    if (!this.startedAt) this.startedAt = Date.now();

    const elapsedTime = Date.now() - this.startedAt;
    let currentFrameIndex = Math.floor(elapsedTime / this.timePerFrame);
    if (currentFrameIndex >= this.numberOfFrames) {
      this.completedOnce = true;
      if (!this.endAtLast) currentFrameIndex %= this.numberOfFrames;
      else currentFrameIndex = this.numberOfFrames - 1;
    }
    this.frameIndex = currentFrameIndex;

    /*
        const diff = Date.now() - this.lastUpdate;
        if(diff >= this.timePerFrame) {
            if (!this.completedOnce || !this.endAtLast) this.frameIndex++;
            if(this.frameIndex >= this.numberOfFrames) {
                this.completedOnce = true;
                if (!this.endAtLast) this.frameIndex = 0;
            }
            const extra = diff - this.timePerFrame;
            this.lastUpdate = Date.now() - extra;
        }
        */
  };
  this.reset = function () {
    this.frameIndex = 0;
    this.startedAt = 0;
    this.completedOnce = false;
  };
}

export default SpriteSheet;
