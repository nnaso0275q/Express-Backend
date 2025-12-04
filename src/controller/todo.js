export const createTodo = async (req, res) => {
  console.log(req.body);
  await Newtodo.create(req.body);
  res.send("successed ");
};
