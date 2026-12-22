export function isSchoolAdminEmail(email: string): boolean {
  return email.trim().toLowerCase() === 'admslimecode@proton.me';
}

export function schoolSetupValidationMessage(issues: ReadonlyArray<{ path: ReadonlyArray<string | number> }>): string {
  const fields = new Set(issues.map(issue => issue.path[0]));
  if (fields.has('email')) return 'No primeiro acesso, use o e-mail administrativo confirmado: admslimecode@proton.me.';
  if (fields.has('name')) return 'Informe o nome do administrador, com pelo menos 2 caracteres e no máximo 120.';
  if (fields.has('password')) return 'Informe a senha do administrador.';
  if (fields.has('bootstrapSecret')) return 'Informe a chave de configuração salva.';
  return 'Os dados de configuração não estão no formato esperado. Atualize a página e tente novamente.';
}