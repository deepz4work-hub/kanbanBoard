export const normalizeData = (data) => {
  const now = new Date().toISOString();

  const normalize = (tasks = []) =>
    tasks.map(t => ({
      ...t,
      toc: t.toc || now,
    }));

  return {
    todo: normalize(data.todo),
    progress: normalize(data.progress),
    done: normalize(data.done),
  };
};
