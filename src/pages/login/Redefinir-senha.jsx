import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Label } from "@/components/ui/label.jsx";
import { SchemaLogin } from "@/components/zod/schemaUsuario.js";

const emailRule = SchemaLogin().shape.email;

const schema = z.object({
  email: z.string()
    .trim()
    .min(1, "Informe o e-mail da sua conta.")
    .superRefine((value, ctx) => {
      if (value && !emailRule.safeParse(value).success) {
        ctx.addIssue({ code: "custom", message: "Informe um e-mail válido." });
      }
    }),
});

const VOLTAR_PARA_ENTRAR = "Voltar para entrar";

export default function RedefinirSenha() {
  const [estado, setEstado] = useState("solicitacao");
  const tituloConfirmacaoRef = useRef(null);
  const temporizadorEnvioRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    if (estado === "confirmacao") {
      tituloConfirmacaoRef.current?.focus();
    }
  }, [estado]);

  useEffect(() => () => clearTimeout(temporizadorEnvioRef.current), []);

  const enviarSolicitacao = () => {
    setEstado("enviando");
    temporizadorEnvioRef.current = setTimeout(() => setEstado("confirmacao"), 300);
  };

  const mensagemStatus = estado === "confirmacao"
    ? "Solicitação enviada. Se houver uma conta com esse e-mail, enviaremos um link para redefinir a senha."
    : estado === "erro"
      ? "Não foi possível enviar a solicitação. Tente novamente."
      : "";

  return (
    <div className="w-full max-w-md mx-auto py-8 md:py-12 text-left">
      <div className="sr-only" role="status" aria-live="polite">
        {mensagemStatus}
      </div>

      {estado === "confirmacao" ? (
        <div className="flex gap-4">
          <span aria-hidden="true" className="w-1 shrink-0 rounded-full bg-blue-900 dark:bg-blue-700" />
          <div className="space-y-4">
            <h1
              ref={tituloConfirmacaoRef}
              tabIndex={-1}
              className="text-2xl font-semibold tracking-tight text-foreground focus:outline-none"
            >
              Solicitação enviada
            </h1>
            <p className="max-w-[55ch] text-[0.9375rem] leading-[1.55] text-muted-foreground">
              Se houver uma conta com esse e-mail, enviaremos um link para redefinir a senha.
            </p>
            <Link
              to="/sign-in"
              className="inline-block rounded-sm text-sm font-medium text-muted-foreground underline-offset-4
              hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {VOLTAR_PARA_ENTRAR}
            </Link>
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Redefinir senha
          </h1>
          <p className="mt-3 max-w-[55ch] text-[0.9375rem] leading-[1.55] text-muted-foreground">
            Informe o e-mail da sua conta para receber o link de redefinição.
          </p>

          <form onSubmit={handleSubmit(enviarSolicitacao)} noValidate className="mt-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground text-sm font-medium">
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="nome@escola.edu.br"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-erro" : undefined}
                className="h-11 rounded-md text-[0.9375rem] text-foreground"
                {...register("email")}
              />
              {errors.email && (
                <p id="email-erro" className="text-[0.8125rem] font-medium text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            {estado === "erro" && (
              <p id="erro-solicitacao" className="text-[0.8125rem] font-medium text-destructive">
                Não foi possível enviar a solicitação. Tente novamente.
              </p>
            )}

            <Button
              type="submit"
              disabled={estado === "enviando"}
              className="h-11 w-full rounded-md text-[0.9375rem] font-medium"
            >
              {estado === "enviando" ? "Enviando…" : "Enviar link de redefinição"}
            </Button>

            <Link
              to="/sign-in"
              className="inline-block rounded-sm text-sm font-medium text-muted-foreground underline-offset-4
              hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {VOLTAR_PARA_ENTRAR}
            </Link>
          </form>
        </>
      )}
    </div>
  );
}
