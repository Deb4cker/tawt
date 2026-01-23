export const CssMeasure = {
    PX: "px",
    REM: "rem",
    EM: "em",
    PERCENT: "%",
    VH: "vh",
    VW: "vw",
} as const;

export type CssMeasure = typeof CssMeasure[keyof typeof CssMeasure];
