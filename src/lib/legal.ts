import { EMAIL, PHONES } from '@/lib/contact'
import { SITE_URL } from '@/lib/site'

/**
 * Datos del titular para las páginas legales (obligatorios por la LSSI y el RGPD).
 * Sustituye los valores entre corchetes por los reales antes de publicar; el build avisa mientras queden.
 */
export const LEGAL_OWNER = {
  name: '[NOMBRE Y APELLIDOS O RAZÓN SOCIAL DEL TITULAR]',
  nif: '[NIF / CIF]',
  address: '[DIRECCIÓN COMPLETA: CALLE, NÚMERO, CÓDIGO POSTAL, LOCALIDAD]',
}

export const LEGAL_UPDATED = '8 de diciembre de 2026'

export type LegalSlug = 'aviso-legal' | 'politica-privacidad' | 'politica-cookies'

export type LegalPageContent = {
  slug: LegalSlug
  title: string
  description: string
  sections: { heading: string; body: (string | string[])[] }[]
}

const domain = SITE_URL.replace(/^https?:\/\//, '')
const phone = PHONES.es.display
const owner = () => `${LEGAL_OWNER.name}, con NIF ${LEGAL_OWNER.nif} y domicilio en ${LEGAL_OWNER.address}`

export const LEGAL_PAGES: Record<LegalSlug, LegalPageContent> = {
  'aviso-legal': {
    slug: 'aviso-legal',
    title: 'Aviso legal',
    description: 'Información legal sobre el titular y las condiciones de uso de la web de G&C Pinturas.',
    sections: [
      {
        heading: 'Datos identificativos',
        body: [
          `En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), te informamos de que el sitio web ${domain} pertenece a ${owner()}, que opera con el nombre comercial G&C Pinturas.`,
          [`Correo electrónico: ${EMAIL}`, `Teléfono: ${phone}`],
        ],
      },
      {
        heading: 'Objeto',
        body: [
          'Esta web presenta los servicios de pintura de G&C Pinturas y facilita el contacto para solicitar presupuestos. Su uso implica la aceptación de este aviso legal.',
        ],
      },
      {
        heading: 'Condiciones de uso',
        body: [
          'Te comprometes a hacer un uso adecuado de la web y de sus contenidos, de acuerdo con la ley y la buena fe, y a no utilizarlos para actividades ilícitas o que puedan dañar la web o a terceros.',
        ],
      },
      {
        heading: 'Propiedad intelectual e industrial',
        body: [
          'Los textos, fotografías, vídeos, logotipos y el diseño de esta web pertenecen a G&C Pinturas o se usan con autorización. No está permitida su reproducción, distribución o transformación sin permiso previo por escrito.',
        ],
      },
      {
        heading: 'Precios, plazos e información de servicios',
        body: [
          'Los precios y plazos que aparecen en la web, como el precio «desde» o el servicio G&C Express 24, son orientativos. Cada trabajo depende del tamaño y del estado de las superficies, y sus condiciones definitivas son las del presupuesto aceptado.',
        ],
      },
      {
        heading: 'Responsabilidad y enlaces',
        body: [
          'Procuramos que la información de la web sea correcta y esté actualizada, pero no garantizamos la ausencia de errores ni la disponibilidad continua del sitio.',
          'La web contiene enlaces a servicios de terceros (WhatsApp, Instagram, correo electrónico). G&C Pinturas no es responsable de sus contenidos ni de sus políticas.',
        ],
      },
      {
        heading: 'Legislación aplicable',
        body: [
          'Este aviso legal se rige por la legislación española. Para cualquier controversia serán competentes los juzgados y tribunales que correspondan según la normativa aplicable, incluida la de protección de consumidores.',
        ],
      },
    ],
  },
  'politica-privacidad': {
    slug: 'politica-privacidad',
    title: 'Política de privacidad',
    description: 'Cómo trata G&C Pinturas los datos personales de quienes contactan a través de la web.',
    sections: [
      {
        heading: 'Responsable del tratamiento',
        body: [`${owner()} (G&C Pinturas). Contacto: ${EMAIL} · ${phone}.`],
      },
      {
        heading: 'Qué datos tratamos',
        body: [
          'Solo los que nos facilitas tú al contactarnos: nombre, localidad, teléfono, correo electrónico, la descripción de tu proyecto y las fotografías que decidas enviarnos.',
          'El formulario de la web no guarda ni envía datos a ningún servidor: prepara un mensaje y abre WhatsApp en tu dispositivo, y eres tú quien decide enviarlo.',
        ],
      },
      {
        heading: 'Para qué los usamos',
        body: [[
          'Responder a tus consultas y preparar tu presupuesto.',
          'Organizar y realizar el trabajo si aceptas el presupuesto.',
          'Cumplir nuestras obligaciones fiscales y contables.',
        ]],
      },
      {
        heading: 'Base legal',
        body: [
          'La aplicación de medidas precontractuales a petición tuya (el presupuesto), la ejecución del contrato si nos encargas el trabajo, tu consentimiento al contactarnos y el cumplimiento de obligaciones legales.',
        ],
      },
      {
        heading: 'Cuánto tiempo los conservamos',
        body: [
          'Los datos de consultas que no terminan en encargo se conservan mientras dure la conversación y hasta un año después. Los de clientes, durante los plazos que exige la normativa fiscal y mercantil.',
        ],
      },
      {
        heading: 'Destinatarios',
        body: [
          'No cedemos tus datos a terceros salvo obligación legal. Para comunicarnos usamos WhatsApp (WhatsApp Ireland Limited) y correo electrónico (Google), que tratan los datos como proveedores de esos servicios según sus propias políticas.',
        ],
      },
      {
        heading: 'Tus derechos',
        body: [
          `Puedes solicitar el acceso, la rectificación, la supresión, la oposición, la limitación del tratamiento o la portabilidad de tus datos escribiendo a ${EMAIL}.`,
          'Si consideras que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).',
        ],
      },
    ],
  },
  'politica-cookies': {
    slug: 'politica-cookies',
    title: 'Política de cookies',
    description: 'Información sobre el uso de cookies y almacenamiento local en la web de G&C Pinturas.',
    sections: [
      {
        heading: 'Esta web no usa cookies',
        body: [
          'No utilizamos cookies propias ni de terceros: ni de análisis, ni de publicidad, ni de redes sociales. Por eso no te pedimos que aceptes cookies al entrar.',
        ],
      },
      {
        heading: 'Preferencia de idioma',
        body: [
          'Si cambias el idioma de la web, guardamos tu elección (español o inglés) en el almacenamiento local de tu navegador, con el nombre «gc-lang», para mostrarte la web en ese idioma la próxima vez. Es un dato técnico que no te identifica, no se envía a ningún servidor y está exento de consentimiento según el artículo 22.2 de la LSSI.',
          'Puedes borrarlo en cualquier momento desde la configuración de tu navegador (datos de sitios web).',
        ],
      },
      {
        heading: 'Enlaces a servicios de terceros',
        body: [
          'Al pulsar un enlace a WhatsApp o Instagram sales de esta web, y esos servicios pueden usar sus propias cookies según sus políticas.',
        ],
      },
      {
        heading: 'Cambios en esta política',
        body: [
          'Si en el futuro incorporamos herramientas que usen cookies, como estadísticas o publicidad, actualizaremos esta política y te pediremos el consentimiento antes de instalarlas.',
        ],
      },
    ],
  },
}

export const LEGAL_SLUGS = Object.keys(LEGAL_PAGES) as LegalSlug[]

export const legalPath = (slug: LegalSlug) => `${import.meta.env.BASE_URL}${slug}/`

export const legalSlugFromPath = (pathname: string) =>
  LEGAL_SLUGS.find(slug => pathname.replace(/\/$/, '') === `${import.meta.env.BASE_URL}${slug}`)
