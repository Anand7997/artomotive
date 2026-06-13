type CheckoutAttribute = {
  key: string
  value: string
}

type CheckoutLine = {
  merchandiseId: string
  quantity: number
  attributes?: CheckoutAttribute[]
}

type CheckoutRequest = {
  lines?: CheckoutLine[]
}

type ShopifyCartResponse = {
  data?: {
    cartCreate?: {
      cart?: {
        checkoutUrl?: string
      }
      userErrors?: Array<{
        field?: string[]
        message: string
      }>
    }
  }
  errors?: Array<{
    message: string
  }>
}

const CART_CREATE_MUTATION = `
  mutation CreateCart($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        checkoutUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`

export async function POST(request: Request) {
  const storeDomain = process.env.SHOPIFY_STORE_DOMAIN
  const storefrontToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN
  const apiVersion = process.env.SHOPIFY_API_VERSION || '2026-04'

  if (!storeDomain || !storefrontToken) {
    return Response.json(
      { error: 'Missing Shopify Storefront API environment variables.' },
      { status: 500 }
    )
  }

  let body: CheckoutRequest

  try {
    body = (await request.json()) as CheckoutRequest
  } catch {
    return Response.json({ error: 'Invalid checkout request body.' }, { status: 400 })
  }

  const lines = normalizeLines(body.lines)

  if (!lines.length) {
    return Response.json({ error: 'Cart is empty or missing Shopify variant IDs.' }, { status: 400 })
  }

  try {
    const response = await fetch(
      `https://${normalizeShopDomain(storeDomain)}/api/${apiVersion}/graphql.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': storefrontToken,
        },
        body: JSON.stringify({
          query: CART_CREATE_MUTATION,
          variables: {
            input: { lines },
          },
        }),
        cache: 'no-store',
      }
    )

    const data = (await response.json()) as ShopifyCartResponse
    const graphqlError = data.errors?.map(error => error.message).join(' ')
    const userError = data.data?.cartCreate?.userErrors?.map(error => error.message).join(' ')
    const checkoutUrl = data.data?.cartCreate?.cart?.checkoutUrl

    if (!response.ok || graphqlError || userError || !checkoutUrl) {
      return Response.json(
        { error: graphqlError || userError || 'Shopify did not return a checkout URL.' },
        { status: response.ok ? 400 : response.status }
      )
    }

    return Response.json({ checkoutUrl })
  } catch {
    return Response.json({ error: 'Unable to create Shopify checkout.' }, { status: 502 })
  }
}

function normalizeLines(lines: CheckoutLine[] | undefined) {
  return (lines ?? [])
    .filter(line => Boolean(line.merchandiseId))
    .map(line => ({
      merchandiseId: line.merchandiseId,
      quantity: Math.max(1, Math.floor(Number(line.quantity) || 1)),
      attributes: (line.attributes ?? [])
        .filter(attribute => attribute.key && attribute.value)
        .map(attribute => ({
          key: attribute.key,
          value: attribute.value,
        })),
    }))
}

function normalizeShopDomain(domain: string) {
  return domain.replace(/^https?:\/\//, '').replace(/\/.*$/, '')
}
