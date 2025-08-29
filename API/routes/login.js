app.post("/login", async (req, res) => {
//     console.log('shbvdsdjh')
//   const { email, password } = req.body;

//   try {
//     const user = await prisma.user.findUnique({ where: { email } });

//     if (!user) {
//       return res.status(401).json({ success: false, message: "Email ou senha inválidos" });
//     }

//     const senhaValida = await bcrypt.compare(password, user.password);
//     console.log('qualquercoisa')
//     if (!senhaValida) {
//       return res.status(401).json({ success: false, message: "Email ou senha inválidos" });
//     }

//     return res.json({ success: true, user });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
console.log('123456')
});