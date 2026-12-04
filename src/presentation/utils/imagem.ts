export function converterDataUrlParaArquivo(
    dataUrl: string,
    nomeArquivo = 'imagem.jpg',
    tipo = 'image/jpeg'
): File {
    const base64 = dataUrl.split(',')[1];
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.codePointAt(i) ?? 0;
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], {type: tipo});
    return new File([blob], nomeArquivo, {type: tipo});
}
