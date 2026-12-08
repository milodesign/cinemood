// Campos que se pueden devolver al cliente: nunca incluye passwordHash.
const PUBLIC_USER_FIELDS = {
  id: true,
  name: true,
  email: true,
  role: true,
};

export const createPrismaUserRepository = (prisma) => {
  // Devuelve el usuario completo (con passwordHash) porque el login lo necesita para comparar.
  const findByEmail = (email) => prisma.user.findUnique({ where: { email } });

  const create = (userData) => prisma.user.create({ data: userData, select: PUBLIC_USER_FIELDS });

  return { findByEmail, create };
};
