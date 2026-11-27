
import "dotenv/config";

import connectDB from "./config/db.js";

import { User } from "./models/User.js";
import { Lead } from "./models/Lead.js";
import { Contact } from "./models/Contact.js";
import { Task } from "./models/Task.js";
import { Note } from "./models/Note.js";

// Dummy Leads
const leadsData = [
  {
    name: "Ali Ahmed",
    email: "ali@techsolutions.com",
    phone: "03001234567",
    company: "Tech Solutions",
    status: "New",
    priority: "High",
    source: "Website",
    value: 150000,
    notes: "Interested in premium CRM software.",
    tags: ["hot-lead", "software"],
  },
  {
    name: "Usman Khan",
    email: "usman@digitalworld.com",
    phone: "03012345678",
    company: "Digital World",
    status: "Qualified",
    priority: "High",
    source: "Referral",
    value: 250000,
    notes: "Looking for business automation.",
    tags: ["qualified", "automation"],
  },
  {
    name: "Ahmed Raza",
    email: "ahmed@webtech.com",
    phone: "03123456789",
    company: "WebTech",
    status: "Proposal",
    priority: "Medium",
    source: "Email Campaign",
    value: 180000,
    notes: "Proposal sent. Waiting for approval.",
    tags: ["proposal"],
  },
  {
    name: "Hassan Ali",
    email: "hassan@softvision.com",
    phone: "03211234567",
    company: "SoftVision",
    status: "Won",
    priority: "High",
    source: "Cold Call",
    value: 300000,
    notes: "Deal successfully closed.",
    tags: ["customer", "won"],
  },
  {
    name: "Bilal Malik",
    email: "bilal@marketpro.com",
    phone: "03331234567",
    company: "MarketPro",
    status: "Lost",
    priority: "Low",
    source: "Social Media",
    value: 90000,
    notes: "Client selected another provider.",
    tags: ["lost"],
  },
  {
    name: "Hamza Sheikh",
    email: "hamza@cloudtech.com",
    phone: "03451234567",
    company: "CloudTech",
    status: "New",
    priority: "Medium",
    source: "Website",
    value: 120000,
    notes: "Interested in cloud services.",
    tags: ["cloud"],
  },
  {
    name: "Usman Tariq",
    email: "usman@nextgen.com",
    phone: "03009876543",
    company: "NextGen",
    status: "Qualified",
    priority: "High",
    source: "Referral",
    value: 220000,
    notes: "Needs a complete CRM solution.",
    tags: ["qualified"],
  },
  {
    name: "Saad Ahmed",
    email: "saad@innovate.com",
    phone: "03119876543",
    company: "Innovate",
    status: "Proposal",
    priority: "Medium",
    source: "Email Campaign",
    value: 175000,
    notes: "Follow up regarding pricing.",
    tags: ["follow-up"],
  },
  {
    name: "Danish Iqbal",
    email: "danish@businesshub.com",
    phone: "03219876543",
    company: "Business Hub",
    status: "Won",
    priority: "High",
    source: "Website",
    value: 400000,
    notes: "Successfully purchased enterprise package.",
    tags: ["won", "enterprise"],
  },
  {
    name: "Zain Abbas",
    email: "zain@startup.com",
    phone: "03339876543",
    company: "Startup Solutions",
    status: "New",
    priority: "Low",
    source: "Other",
    value: 75000,
    notes: "Interested in a basic package.",
    tags: ["startup"],
  },
];

// Dummy Contacts
const contactsData = [
  {
    name: "Ali Ahmed",
    email: "ali@techsolutions.com",
    phone: "03001234567",
    company: "Tech Solutions",
    title: "CEO",
    tags: ["client", "business"],
    notes: "Main decision maker.",
    favorite: true,
  },
  {
    name: "Usman Khan",
    email: "usman@digitalworld.com",
    phone: "03012345678",
    company: "Digital World",
    title: "Marketing Manager",
    tags: ["marketing"],
    notes: "Interested in marketing automation.",
    favorite: false,
  },
  {
    name: "Ahmed Raza",
    email: "ahmed@webtech.com",
    phone: "03123456789",
    company: "WebTech",
    title: "Project Manager",
    tags: ["project"],
    notes: "Handles software projects.",
    favorite: true,
  },
  {
    name: "Hassan Ali",
    email: "hassan@softvision.com",
    phone: "03211234567",
    company: "SoftVision",
    title: "Director",
    tags: ["customer"],
    notes: "Existing customer.",
    favorite: true,
  },
  {
    name: "Bilal Malik",
    email: "bilal@marketpro.com",
    phone: "03331234567",
    company: "MarketPro",
    title: "Sales Manager",
    tags: ["sales"],
    notes: "Potential business contact.",
    favorite: false,
  },
];

// Main Seed Function
const seedData = async () => {
  try {
    await connectDB();

    const user = await User.findOne({
      email: process.env.SEED_USER_EMAIL,
    });

    if (!user) {
      throw new Error(
        "Seed user not found. Add SEED_USER_EMAIL to your .env file."
      );
    }

    const owner = user._id;

    console.log(`Seeding data for: ${user.email}`);

    // Remove previous seed data only
    await Lead.deleteMany({
      owner,
      tags: "seed-data",
    });

    await Contact.deleteMany({
      owner,
      tags: "seed-data",
    });

    await Task.deleteMany({
      owner,
      title: /^\[SEED\]/,
    });

    await Note.deleteMany({
      owner,
      content: /^\[SEED\]/,
    });

    // Create Leads
    const leads = await Lead.insertMany(
      leadsData.map((lead, index) => ({
        ...lead,
        owner,
        tags: [...lead.tags, "seed-data"],
        order: index,
        createdAt: new Date(
          Date.now() - (index + 1) * 86400000
        ),
      }))
    );

    // Create Contacts
    const contacts = await Contact.insertMany(
      contactsData.map((contact) => ({
        ...contact,
        owner,
        tags: [...contact.tags, "seed-data"],
      }))
    );

    // Create Tasks
    const tasksData = [
      {
        title: "[SEED] Follow up with Ali",
        description: "Discuss premium CRM package.",
        status: "Pending",
        priority: "High",
        relatedLead: leads[0]._id,
        relatedContact: contacts[0]._id,
        dueDate: new Date(Date.now() + 86400000),
      },
      {
        title: "[SEED] Send business proposal",
        description: "Prepare and send pricing proposal.",
        status: "In Progress",
        priority: "High",
        relatedLead: leads[2]._id,
        relatedContact: contacts[2]._id,
        dueDate: new Date(Date.now() + 2 * 86400000),
      },
      {
        title: "[SEED] Schedule client meeting",
        description: "Arrange meeting with Digital World.",
        status: "Pending",
        priority: "Medium",
        relatedLead: leads[1]._id,
        relatedContact: contacts[1]._id,
        dueDate: new Date(Date.now() + 3 * 86400000),
      },
      {
        title: "[SEED] Complete CRM onboarding",
        description: "Onboard SoftVision team.",
        status: "Completed",
        priority: "High",
        relatedLead: leads[3]._id,
        relatedContact: contacts[3]._id,
        completedAt: new Date(),
      },
      {
        title: "[SEED] Review sales pipeline",
        description: "Check all active sales opportunities.",
        status: "In Progress",
        priority: "Medium",
        relatedLead: leads[5]._id,
        relatedContact: contacts[4]._id,
        dueDate: new Date(Date.now() + 4 * 86400000),
      },
      {
        title: "[SEED] Contact new prospect",
        description: "Discuss basic CRM requirements.",
        status: "Pending",
        priority: "Low",
        relatedLead: leads[9]._id,
        dueDate: new Date(Date.now() + 5 * 86400000),
      },
      {
        title: "[SEED] Prepare monthly report",
        description: "Prepare sales performance report.",
        status: "Completed",
        priority: "Medium",
        completedAt: new Date(),
      },
      {
        title: "[SEED] Follow up on enterprise deal",
        description: "Check enterprise package feedback.",
        status: "Pending",
        priority: "High",
        relatedLead: leads[8]._id,
        relatedContact: contacts[3]._id,
        dueDate: new Date(Date.now() + 6 * 86400000),
      },
    ];

    const tasks = await Task.insertMany(
      tasksData.map((task) => ({
        ...task,
        owner,
      }))
    );

    // Create Notes
    const notesData = [
      {
        content: "[SEED] Client is interested in our premium CRM package.",
        lead: leads[0]._id,
        contact: contacts[0]._id,
        pinned: true,
      },
      {
        content: "[SEED] Proposal sent. Client will respond next week.",
        lead: leads[2]._id,
        contact: contacts[2]._id,
        pinned: false,
      },
      {
        content: "[SEED] Successfully closed the enterprise deal.",
        lead: leads[8]._id,
        contact: contacts[3]._id,
        pinned: true,
      },
      {
        content: "[SEED] Client requested a product demonstration.",
        lead: leads[5]._id,
        contact: contacts[4]._id,
        pinned: false,
      },
      {
        content: "[SEED] Follow up with the client regarding pricing.",
        lead: leads[1]._id,
        contact: contacts[1]._id,
        pinned: false,
      },
    ];

    const notes = await Note.insertMany(
      notesData.map((note) => ({
        ...note,
        owner,
      }))
    );

    console.log("--------------------------------");
    console.log("NEXORA CRM SEED SUCCESSFUL");
    console.log(`Leads created: ${leads.length}`);
    console.log(`Contacts created: ${contacts.length}`);
    console.log(`Tasks created: ${tasks.length}`);
    console.log(`Notes created: ${notes.length}`);
    console.log("--------------------------------");

    process.exitCode = 0;

  } catch (error) {
    console.error("Seed Error:", error);
    process.exitCode = 1;

  } finally {
    const mongoose = await import("mongoose");
    await mongoose.default.disconnect();
  }
};

seedData();
