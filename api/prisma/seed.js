const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Creando cursos de ejemplo...");

  const course = await prisma.course.create({
    data: {
      title: "Inglés Básico",
      language: "English",
      units: {
        create: [
          {
            title: "Unit 1: Basics",
            order: 1,
            lessons: {
              create: [
                {
                  title: "Lesson 1: Numbers",
                  order: 1,
                  questions: {
                    create: [
                      {
                        text: "¿Cómo se dice 'one' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Uno", isCorrect: true },
                            { text: "Dos", isCorrect: false },
                            { text: "Tres", isCorrect: false },
                            { text: "Cuatro", isCorrect: false }
                          ]
                        }
                      },
                      {
                        text: "¿Cómo se dice 'two' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Uno", isCorrect: false },
                            { text: "Dos", isCorrect: true },
                            { text: "Tres", isCorrect: false },
                            { text: "Cuatro", isCorrect: false }
                          ]
                        }
                      },
                      {
                        text: "¿Cómo se dice 'three' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Uno", isCorrect: false },
                            { text: "Dos", isCorrect: false },
                            { text: "Tres", isCorrect: true },
                            { text: "Cuatro", isCorrect: false }
                          ]
                        }
                      }
                    ]
                  }
                },
                {
                  title: "Lesson 2: Colors",
                  order: 2,
                  questions: {
                    create: [
                      {
                        text: "¿Cómo se dice 'red' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Azul", isCorrect: false },
                            { text: "Verde", isCorrect: false },
                            { text: "Rojo", isCorrect: true },
                            { text: "Amarillo", isCorrect: false }
                          ]
                        }
                      },
                      {
                        text: "¿Cómo se dice 'blue' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Azul", isCorrect: true },
                            { text: "Verde", isCorrect: false },
                            { text: "Rojo", isCorrect: false },
                            { text: "Amarillo", isCorrect: false }
                          ]
                        }
                      },
                      {
                        text: "¿Cómo se dice 'green' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Azul", isCorrect: false },
                            { text: "Verde", isCorrect: true },
                            { text: "Rojo", isCorrect: false },
                            { text: "Amarillo", isCorrect: false }
                          ]
                        }
                      }
                    ]
                  }
                },
                {
                  title: "Lesson 3: Greetings",
                  order: 3,
                  questions: {
                    create: [
                      {
                        text: "¿Cómo se dice 'Hello' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Adiós", isCorrect: false },
                            { text: "Hola", isCorrect: true },
                            { text: "Gracias", isCorrect: false },
                            { text: "Por favor", isCorrect: false }
                          ]
                        }
                      },
                      {
                        text: "¿Cómo se dice 'Goodbye' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Adiós", isCorrect: true },
                            { text: "Hola", isCorrect: false },
                            { text: "Gracias", isCorrect: false },
                            { text: "Por favor", isCorrect: false }
                          ]
                        }
                      },
                      {
                        text: "Traduce 'Thank you'",
                        type: "translation",
                        options: {
                          create: [
                            { text: "Gracias", isCorrect: true },
                            { text: "Por favor", isCorrect: false },
                            { text: "Hola", isCorrect: false },
                            { text: "Adiós", isCorrect: false }
                          ]
                        }
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            title: "Unit 2: Family",
            order: 2,
            lessons: {
              create: [
                {
                  title: "Lesson 1: Family Members",
                  order: 1,
                  questions: {
                    create: [
                      {
                        text: "¿Cómo se dice 'Mother' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Madre", isCorrect: true },
                            { text: "Padre", isCorrect: false },
                            { text: "Hermano", isCorrect: false },
                            { text: "Hermana", isCorrect: false }
                          ]
                        }
                      },
                      {
                        text: "¿Cómo se dice 'Father' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Madre", isCorrect: false },
                            { text: "Padre", isCorrect: true },
                            { text: "Hermano", isCorrect: false },
                            { text: "Hermana", isCorrect: false }
                          ]
                        }
                      },
                      {
                        text: "¿Cómo se dice 'Sister' en español?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Madre", isCorrect: false },
                            { text: "Padre", isCorrect: false },
                            { text: "Hermano", isCorrect: false },
                            { text: "Hermana", isCorrect: true }
                          ]
                        }
                      }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    },
    include: {
      units: {
        include: {
          lessons: {
            include: {
              questions: {
                include: {
                  options: true
                }
              }
            }
          }
        }
      }
    }
  });

  console.log("Curso creado:", course.title);
  console.log("Unidades:", course.units.length);

  const course2 = await prisma.course.create({
    data: {
      title: "Español para Angloparlantes",
      language: "Spanish",
      units: {
        create: [
          {
            title: "Unit 1: Saludos",
            order: 1,
            lessons: {
              create: [
                {
                  title: "Lesson 1: Saludos Básicos",
                  order: 1,
                  questions: {
                    create: [
                      {
                        text: "¿How do you say 'Hola' in English?",
                        type: "multiple_choice",
                        options: {
                          create: [
                            { text: "Goodbye", isCorrect: false },
                            { text: "Thank you", isCorrect: false },
                            { text: "Hello", isCorrect: true },
                            { text: "Please", isCorrect: false }
                          ]
                        }
                      }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    }
  });

  console.log("Segundo curso creado:", course2.title);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });