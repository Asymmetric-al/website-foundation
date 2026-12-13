import type { Access, CollectionConfig } from "payload";

import { getSiteOrigin } from "../../lib/site";

const signedInEditor: Access = ({ req }) => req.user?.collection === "users";

export const Users: CollectionConfig = {
  slug: "users",
  auth: {
    cookies: {
      sameSite: "Lax",
      secure: getSiteOrigin() !== null,
    },
  },
  admin: { useAsTitle: "email" },
  access: {
    create: signedInEditor,
    read: signedInEditor,
    update: signedInEditor,
    delete: signedInEditor,
  },
  versions: false,
  fields: [],
};
