import * as React from "react";
import {FormProvider, useForm} from "react-hook-form";
import {useState} from "react";
import {Input} from "@/components/ui/input.jsx";
import {Label} from "@/components/ui/label.jsx";
import {Button} from "@/components/ui/button.jsx";
// import {zodResolver} from "@hookform/resolvers/zod";
import {SchemaContact} from "@/components/zod/schemaContact.js";
import {Textarea} from "@/components/ui/textarea.jsx";

// const schema = SchemaContact();

export default function Contact() {

  const methods = useForm({
    // resolver: zodResolver(schema),
    defaultValues: {
      nomeCompleto: '',
      email: '',
      message: '',
    },
  });
  const {
    register,
    handleSubmit,
    formState : {errors, isSubmitting, isSubmitted},
    reset
  } = methods;

  const [error, setError] = useState();
  // const temErro = Object.keys(errors).length > 0;

  // * DEIXAR AQUI POR ENQUANTO PORQUE ISSO DEPENDE DOS REQUISITOS E PRECISO
  // AINDA DECIDIR COMO SERA FEITO O ATENDIMENTO *
  const handleSubmitContact = async ({e, data}) => {
    e.preventDefault();
    if (!data.nomeCompleto || !data.email || !data.message) {
      setError("Por favro, preencha todos os campos");
      return;
    }
    const formContact = await fetch("https://formspree.io/f/xwvnzbjb", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (formContact.ok) {
      alert("Mensagem enviada com sucesso para clebergarzaro74@gmail.com ", formContact.message);
      reset();
    } else{
      alert("Erro ao enviar mensagem");
    }
  };

  return (
    <FormProvider {...methods} >
      <section id="contacts" className="py-20 md:py-12 bg-background">
        {/** voltar ao topo **/}
        <span className="text-sm mb-1 mr-12 top-26 text-primary flex relative justify-end">
          <a href="#" className="hover:text-destructive transition-colors duration-300">
            Voltar ao topo
          </a>
        </span>
        <main onSubmit={handleSubmit(handleSubmitContact)} className="space-y-6">
          {/*action="https://formspree.io/f/xwvnzbjb" method="POST"*/}
          <form >
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto">

                {/** section header **/}
                <div className="relative h-full min-h-96 lg:min-h-full flex items-center justify-center">
                  {/* Decorative Background Shape - inset-0 */}
                  <div className="absolute  bg-linear-to-br from-primary to-muted rounded-3xl opacity-50" />
                  {/* Feature Cards - Floating Animation */}
                  <div className="relative w-full max-w-md space-y-6">

                </div>
                  </div>
                <div className="text-center mb-12 ">
                  <p className="text-2xl md:text-4xl font-bold text-foreground mb-4">Entre em Contato</p>
                  <p className="text-lg text-muted-foreground">
                    Alguma dúvida ou problema? <br/> Nossa equipe está pronta para ajudar você a começar ou continuar sua
                    jornada.
                  </p>
                </div>

                {/** campo nome **/}
                <div className="block text-sm font-medium text-foreground mb-6">
                  <Label htmlFor="nome-completo">
                    Nome Completo
                    <span className="text-destructive font-bold text-sm"> * </span>
                  </Label>
                  <Input
                    type="text"
                    {...register("nomeCompleto", { required: true })} //lidar com erros
                    placeholder="Digite seu nome completo"
                    id="nome-completo"
                    className="w-full border-l-2 border-input hover:border-l-destructive shadow-sm rounded h-10
                     text-foreground"
                  />
                </div>
                {/** campo email **/}
                <div className="block text-sm font-medium text-foreground mb-6">
                  <Label htmlFor="email">
                    Email
                    <span className="text-destructive font-bold text-sm"> * </span>
                  </Label>
                  <Input
                    type="email"
                    {...register("email", { required: true })}
                    placeholder="Digite seu e-mail"
                    id="email"
                    className="w-full border-l-2 border-input hover:border-l-destructive shadow-sm rounded h-10
                    text-foreground"
                  />
                </div>

                {/** campo mensagem **/}
                <div className="block text-sm font-medium text-foreground mb-6">
                  <Label htmlFor="mensagem">
                    Mensagem
                    <span className="text-destructive font-bold text-sm"> * </span>
                  </Label>
                  <Textarea
                    type="text"
                    {...register("mensagem", { required: true })}
                    placeholder="Digite sua mensagem"
                    id="mensagem"
                    className="w-full border-l-2 border-input hover:border-l-destructive shadow-sm rounded h-10
                    text-foreground"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center mt-4 border border-transparent rounded text-sm
                  font-medium transition-colors"
                >
                  { isSubmitting ? 'Enviando...' : 'Enviar Mensagem' }

                </Button>

                {/* AVISO DE PREENCHIMENTO OBRIGATÓRIO */}
                {isSubmitted && errors && (
                  <div className="w-full p-4 bg-destructive/10 border  border-destructive/50 rounded text-destructive text-center
                   text-sm font-bold mt-4 animate-pulse">
                    {/*CONTNINUAR COM O AVISO, TERMINAR ISSO AI MANO, DEPOIS VER A QUESTAO DO EMAIL ENVIADO*/}
                    {/*VER SE DEIXA SO UM EMAIL OU CONTINUA COMESTA FORMULARIO MESMO*/}
                    {/*VER TAMBEM OUTROS MDDELOA DE CONTADO PARA COLOCAR LA NO HEADER, CLICA EM CONTATO E MOSTRA OUTRA COISA , VAMOS DECIDIR ISTO*/}
                    {/*NA PROXIM ASEMANA*/}

                    ⚠️ Por favor, preencha todos os campos obrigatórios!

                  </div>
                )}
              </div>
            </div>
          </form>
        </main>
      </section>

    </FormProvider>
  );
}