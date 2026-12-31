/** Khung giờ trong ngày ở Việt Nam, để cảnh lớp học và lời chào khớp với ngoài trời. */
export type DayPart = "sang" | "trua" | "chieu" | "toi";
export const hourInVietnam = (ms = Date.now()) => Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", hourCycle: "h23" }).format(ms));
export const dayPart = (hour: number): DayPart => (hour >= 5 && hour < 11 ? "sang" : hour >= 11 && hour < 16 ? "trua" : hour >= 16 && hour < 19 ? "chieu" : "toi");
export const GREETING: Record<DayPart, string> = { sang: "Chào buổi sáng", trua: "Chào buổi trưa", chieu: "Chào buổi chiều", toi: "Chào buổi tối" };
