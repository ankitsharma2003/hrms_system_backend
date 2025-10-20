export const getPagination = (page = 1, limit = 10) => {
  page = Number(page);
  limit = Number(limit);

  if (isNaN(page) || page < 1) page = 1;
  if (isNaN(limit) || limit < 1 || limit > 100) limit = 10; // ✅ Limit max 100 for safety

  const offset = (page - 1) * limit;

  return { page, limit, offset };
};

export const getPagingData = (rows, total, page, limit) => {
  const totalPages = Math.ceil(total / limit);

  return {
    data: rows,
    meta: {
      total,
      totalPages,
      currentPage: page,
      pageSize: limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  };
};
