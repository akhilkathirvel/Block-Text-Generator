export function convertToBlockText(input: string | null): string | null {
    if (input === null) return null;  
    let sb: string[] = [];
    for (const ch of input) {
        if (/[A-Za-z]/.test(ch)) {
            sb.push(`:regional_indicator_${ch.toLowerCase()}:`);
        } else if (ch === " ") {
            sb.push(" ");
        } else {
            sb.push(ch);  
        }
    }
    return sb.join("");
}
