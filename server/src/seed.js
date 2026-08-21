import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";

import User from "./models/User.js";
import Patient from "./models/Patient.js";
import Doctor from "./models/Doctor.js";
import Appointment from "./models/Appointment.js";
import MedicalRecord from "./models/MedicalRecord.js";
import Invoice from "./models/Invoice.js";

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    console.log("\nClearing existing demo data...");

    await Appointment.deleteMany({
      appointmentId: {
        $in: ["APT-00001", "APT-00002"],
      },
    });

    await MedicalRecord.deleteMany({
      recordId: "REC-00001",
    });

    await Invoice.deleteMany({
      invoiceId: "INV-00001",
    });

    await Patient.deleteMany({
      patientId: {
        $in: ["PAT-00001", "PAT-00002", "PAT-00003"],
      },
    });

    await Doctor.deleteMany({
      doctorId: {
        $in: ["DOC-00001", "DOC-00002"],
      },
    });

    await User.deleteMany({
      email: {
        $in: [
          "admin@medicare.com",
          "receptionist@medicare.com",
          "doctor@medicare.com",
        ],
      },
    });

    console.log("Old demo data cleared.");

    const adminPassword = await bcrypt.hash("Admin@123", 12);
    const receptionistPassword = await bcrypt.hash(
      "Reception@123",
      12
    );
    const doctorPassword = await bcrypt.hash("Doctor@123", 12);

    const admin = await User.create({
      name: "System Administrator",
      email: "admin@medicare.com",
      password: adminPassword,
      role: "admin",
    });

    const receptionist = await User.create({
      name: "Front Desk Receptionist",
      email: "receptionist@medicare.com",
      password: receptionistPassword,
      role: "receptionist",
    });

    const doctorUser = await User.create({
      name: "Dr. Arjun Rao",
      email: "doctor@medicare.com",
      password: doctorPassword,
      role: "doctor",
    });

    console.log("Users created.");

    const doctor1 = await Doctor.create({
      doctorId: "DOC-00001",
      user: doctorUser._id,
      name: "Dr. Arjun Rao",
      email: "doctor@medicare.com",
      phone: "9876543210",
      specialization: "Cardiology",
      department: "Cardiology",
      qualification: "MBBS, MD",
      experience: 10,
      consultationFee: 800,
      active: true,
      availability: [
        {
          day: "Monday",
          startTime: "09:00",
          endTime: "13:00",
        },
        {
          day: "Tuesday",
          startTime: "09:00",
          endTime: "13:00",
        },
        {
          day: "Wednesday",
          startTime: "14:00",
          endTime: "18:00",
        },
        {
          day: "Thursday",
          startTime: "09:00",
          endTime: "13:00",
        },
        {
          day: "Friday",
          startTime: "09:00",
          endTime: "13:00",
        },
      ],
    });

    const doctor2 = await Doctor.create({
      doctorId: "DOC-00002",
      name: "Dr. Priya Sharma",
      email: "priya@medicare.com",
      phone: "9876543211",
      specialization: "General Medicine",
      department: "General Medicine",
      qualification: "MBBS, MD",
      experience: 7,
      consultationFee: 500,
      active: true,
      availability: [
        {
          day: "Monday",
          startTime: "10:00",
          endTime: "16:00",
        },
        {
          day: "Tuesday",
          startTime: "10:00",
          endTime: "16:00",
        },
        {
          day: "Wednesday",
          startTime: "10:00",
          endTime: "16:00",
        },
        {
          day: "Thursday",
          startTime: "10:00",
          endTime: "16:00",
        },
        {
          day: "Friday",
          startTime: "10:00",
          endTime: "16:00",
        },
      ],
    });

    console.log("Doctors created.");

    const patient1 = await Patient.create({
      patientId: "PAT-00001",
      firstName: "Rahul",
      lastName: "Kumar",
      dateOfBirth: new Date("1998-05-12"),
      gender: "Male",
      bloodGroup: "O+",
      phone: "9000000001",
      email: "rahul@example.com",
      address: "Vijayawada, Andhra Pradesh",
      emergencyContact: "Suresh Kumar",
      emergencyContactPhone: "9000000011",
      allergies: ["Penicillin"],
      existingConditions: ["Hypertension"],
      active: true,
    });

    const patient2 = await Patient.create({
      patientId: "PAT-00002",
      firstName: "Ananya",
      lastName: "Reddy",
      dateOfBirth: new Date("2001-08-20"),
      gender: "Female",
      bloodGroup: "A+",
      phone: "9000000002",
      email: "ananya@example.com",
      address: "Guntur, Andhra Pradesh",
      emergencyContact: "Ramesh Reddy",
      emergencyContactPhone: "9000000012",
      allergies: [],
      existingConditions: [],
      active: true,
    });

    const patient3 = await Patient.create({
      patientId: "PAT-00003",
      firstName: "Vikram",
      lastName: "Singh",
      dateOfBirth: new Date("1995-11-04"),
      gender: "Male",
      bloodGroup: "B+",
      phone: "9000000003",
      email: "vikram@example.com",
      address: "Hyderabad, Telangana",
      emergencyContact: "Raj Singh",
      emergencyContactPhone: "9000000013",
      allergies: ["Dust"],
      existingConditions: [],
      active: true,
    });

    console.log("Patients created.");

    const appointment1 = await Appointment.create({
      appointmentId: "APT-00001",
      patient: patient1._id,
      doctor: doctor1._id,
      date: new Date("2026-08-24"),
      startTime: "10:00",
      endTime: "10:30",
      reason: "Routine cardiac consultation",
      notes: "Regular follow-up",
      status: "Scheduled",
      createdBy: receptionist._id,
    });

    const appointment2 = await Appointment.create({
      appointmentId: "APT-00002",
      patient: patient2._id,
      doctor: doctor2._id,
      date: new Date("2026-08-25"),
      startTime: "11:00",
      endTime: "11:30",
      reason: "General health consultation",
      notes: "Routine check-up",
      status: "Confirmed",
      createdBy: receptionist._id,
    });

    console.log("Appointments created.");

    await MedicalRecord.create({
      recordId: "REC-00001",
      patient: patient1._id,
      doctor: doctor1._id,
      appointment: appointment1._id,
      visitDate: new Date("2026-08-24"),
      symptoms: ["Mild chest discomfort"],
      diagnosis: "Hypertension follow-up",
      bloodPressure: "130/85",
      heartRate: 78,
      temperature: 36.7,
      weight: 72,
      notes: "Continue regular monitoring.",
      prescription: [
        {
          medicineName: "Amlodipine",
          dosage: "5mg",
          frequency: "Once daily",
          duration: "30 days",
          instructions: "After breakfast",
        },
      ],
      followUpDate: new Date("2026-09-24"),
    });

    console.log("Medical record created.");

    await Invoice.create({
      invoiceId: "INV-00001",
      patient: patient1._id,
      appointment: appointment1._id,
      services: [
        {
          name: "Cardiology Consultation",
          quantity: 1,
          unitPrice: 800,
          total: 800,
        },
      ],
      consultationFee: 800,
      medicineCharges: 0,
      labCharges: 0,
      otherCharges: 0,
      discount: 0,
      tax: 0,
      total: 800,
      paymentStatus: "Pending",
      paymentMethod: "UPI",
    });

    console.log("Invoice created.");

    console.log("\n==========================================");
    console.log("      MEDICARE DATABASE SEED COMPLETE");
    console.log("==========================================");

    console.log("\nADMIN");
    console.log("Email    : admin@medicare.com");
    console.log("Password : Admin@123");

    console.log("\nRECEPTIONIST");
    console.log("Email    : receptionist@medicare.com");
    console.log("Password : Reception@123");

    console.log("\nDOCTOR");
    console.log("Email    : doctor@medicare.com");
    console.log("Password : Doctor@123");

    console.log("\nDATA CREATED");
    console.log("------------------------------------------");
    console.log("Users           : 3");
    console.log("Doctors         : 2");
    console.log("Patients        : 3");
    console.log("Appointments    : 2");
    console.log("Medical Records : 1");
    console.log("Invoices        : 1");

    console.log("\nSeed completed successfully.");
    console.log("Run 'npm run dev' to start the application.\n");

    process.exit(0);
  } catch (error) {
    console.error("\n==========================================");
    console.error("          DATABASE SEED FAILED");
    console.error("==========================================");
    console.error(error);
    process.exit(1);
  }
};

seed();