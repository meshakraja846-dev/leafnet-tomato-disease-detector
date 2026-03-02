import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DetectionRecord {
    timestamp: Time;
    disease: string;
    confidence: number;
}
export type Time = bigint;
export interface backendInterface {
    clearHistory(): Promise<void>;
    detectDisease(imageData: Uint8Array): Promise<DetectionRecord>;
    getDetectionHistory(): Promise<Array<DetectionRecord>>;
}
