// shortcut: número lido na fachada da loja (vídeo institucional); confirmar com o cliente antes do deploy.
export const WHATSAPP = "5543984447680"
export const INSTAGRAM = "https://www.instagram.com/web_morada_decor/"
export const ENDERECO = "Av. Ademar Bornia, 1183 · Jardim Europa · Sarandi - PR"
export const MAPS = "https://www.google.com/maps/dir//Av.+Ademar+Bornia,+1183+-+Jardim+Europa,+Sarandi+-+PR,+87113-000"
export const CNPJ = "50.727.397/0001-96"

export const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
