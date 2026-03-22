import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { Prisma, Role, UserStatus } from "../../generated/prisma/client";
// If your Prisma file is located elsewhere, you can change the path

export const auth = betterAuth({
  database: prismaAdapter(Prisma, {
    provider: "postgresql", // or "mysql", "postgresql", ...etc
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: Role.PATIENT, // Default role is "patient"
      },
      status: {
        type: "string",
        required: true,
        defaultValue: UserStatus.ACTIVE, // Default status is "active"
      },
      needPasswordChange: {
        type: "boolean",
        required: true,
        defaultValue: false, // Default is false
      },
      isDeleted: {
        type: "boolean",
        required: true,
        defaultValue: false, // Default is false
      },
      deletedAt: {
        type: "date",
        required: false,
        defaultValue: null, // Default is null
      },
    },
  },
});
