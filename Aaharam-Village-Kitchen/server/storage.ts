import { db } from "./db";
import { inquiries, reservations, type CreateInquiryRequest, type CreateReservationRequest, type InquiryResponse, type ReservationResponse } from "@shared/schema";

export interface IStorage {
  createInquiry(inquiry: CreateInquiryRequest): Promise<InquiryResponse>;
  createReservation(reservation: CreateReservationRequest): Promise<ReservationResponse>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(insertInquiry: CreateInquiryRequest): Promise<InquiryResponse> {
    const [inquiry] = await db.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }

  async createReservation(insertReservation: CreateReservationRequest): Promise<ReservationResponse> {
    const [reservation] = await db.insert(reservations).values(insertReservation).returning();
    return reservation;
  }
}

export const storage = new DatabaseStorage();
