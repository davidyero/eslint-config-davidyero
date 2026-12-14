// Regla dura 4: sin barrels. `export * from` en un index. Regla propia (no
// `no-restricted-syntax`) para que su severidad no se mezcle con la de colores o texto crudo.
export default {
  meta: {
    type: 'problem',
    schema: [],
    messages: { barrel: 'Sin barrels: importa directamente el archivo de origen.' },
  },
  create(context) {
    return {
      ExportAllDeclaration(node) {
        context.report({ node, messageId: 'barrel' });
      },
    };
  },
};
