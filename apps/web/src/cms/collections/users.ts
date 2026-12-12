import type { Access, CollectionConfig } from "payload";

const signedInEditor: Access = ({ req }) => req.user?.collection === "users";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email" },
  access: {
    create: signedInEditor,
    read: signedInEditor,
    update: signedInEditor,
    delete: signedInEditor,
  },
  fields: [],
};
