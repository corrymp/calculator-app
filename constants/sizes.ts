
const btnWidth = 70;
const btnHeight = 60;
const btnsPerRow = 4;
const btnsPerCol = 10;
const btnGap = 10;

export const BUTTON_GAP = btnGap;
export const BUTTON_WIDTH = btnWidth;
export const BUTTON_HEIGHT = btnHeight;
export const BUTTONS_PER_ROW = btnsPerRow;
export const BUTTONS_PER_COLUMN = btnsPerCol;
export const WIDE_BUTTON_WIDTH = BUTTON_WIDTH * 2 + BUTTON_GAP;
export const TALL_BUTTON_HEIGHT = BUTTON_HEIGHT * 2 + BUTTON_GAP;
export const TOTAL_WIDTH = (BUTTON_WIDTH + BUTTON_GAP) * BUTTONS_PER_ROW - BUTTON_GAP;
export const TOTAL_HEIGHT = (BUTTON_HEIGHT + BUTTON_GAP) * BUTTONS_PER_COLUMN - BUTTON_GAP;
