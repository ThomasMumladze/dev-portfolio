const TIME_ZONE = "Asia/Tbilisi";

export const formatTime = (date: Date = new Date()): string => {
    const year = date.toLocaleDateString("en-GB", { timeZone: TIME_ZONE, year: "numeric" });
    const time = date.toLocaleTimeString("en-GB", { timeZone: TIME_ZONE });

    return `${year} / ${time}`;
};
