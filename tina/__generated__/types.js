export function gql(strings, ...args) {
  let str = "";
  strings.forEach((string, i) => {
    str += string + (args[i] || "");
  });
  return str;
}
export const AktualnosciPartsFragmentDoc = gql`
    fragment AktualnosciParts on Aktualnosci {
  __typename
  wpisy {
    __typename
    title
    text
    img
    data
    slug
    published
  }
}
    `;
export const KalendarzPartsFragmentDoc = gql`
    fragment KalendarzParts on Kalendarz {
  __typename
  wydarzenia {
    __typename
    title
    date
    dateText
    text
    published
  }
}
    `;
export const GaleriaPartsFragmentDoc = gql`
    fragment GaleriaParts on Galeria {
  __typename
  albumy {
    __typename
    title
    year
    photos
    published
  }
}
    `;
export const DokumentyPartsFragmentDoc = gql`
    fragment DokumentyParts on Dokumenty {
  __typename
  kategorie {
    __typename
    id
    label
    icon
  }
  dokumenty {
    __typename
    title
    description
    file
    downloadName
    kategoria
    published
  }
}
    `;
export const ZarzadPartsFragmentDoc = gql`
    fragment ZarzadParts on Zarzad {
  __typename
  osoby {
    __typename
    imieNazwisko
    funkcja
    zdjecie
    opublikowane
  }
}
    `;
export const DzialaniaPartsFragmentDoc = gql`
    fragment DzialaniaParts on Dzialania {
  __typename
  pozycje {
    __typename
    tytul
    opis
    zdjecie
    opublikowane
  }
}
    `;
export const StronaPartsFragmentDoc = gql`
    fragment StronaParts on Strona {
  __typename
  naglowek {
    __typename
    tytul
    podtytul
    zdjecie
  }
  oNas {
    __typename
    tytul
    tresc
    zdjecie
    opisZdjecia
    coRobimy
    czymSieZajmujemy
  }
  kontakt {
    __typename
    adres
    email
    facebook
    przewodniczacy {
      __typename
      imieNazwisko
      telefon
    }
    telefony {
      __typename
      numer
      opis
      alarmowy
    }
    linki {
      __typename
      nazwa
      adres
    }
  }
}
    `;
export const AktualnosciDocument = gql`
    query aktualnosci($relativePath: String!) {
  aktualnosci(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...AktualnosciParts
  }
}
    ${AktualnosciPartsFragmentDoc}`;
export const AktualnosciConnectionDocument = gql`
    query aktualnosciConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: AktualnosciFilter) {
  aktualnosciConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...AktualnosciParts
      }
    }
  }
}
    ${AktualnosciPartsFragmentDoc}`;
export const KalendarzDocument = gql`
    query kalendarz($relativePath: String!) {
  kalendarz(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...KalendarzParts
  }
}
    ${KalendarzPartsFragmentDoc}`;
export const KalendarzConnectionDocument = gql`
    query kalendarzConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: KalendarzFilter) {
  kalendarzConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...KalendarzParts
      }
    }
  }
}
    ${KalendarzPartsFragmentDoc}`;
export const GaleriaDocument = gql`
    query galeria($relativePath: String!) {
  galeria(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...GaleriaParts
  }
}
    ${GaleriaPartsFragmentDoc}`;
export const GaleriaConnectionDocument = gql`
    query galeriaConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: GaleriaFilter) {
  galeriaConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...GaleriaParts
      }
    }
  }
}
    ${GaleriaPartsFragmentDoc}`;
export const DokumentyDocument = gql`
    query dokumenty($relativePath: String!) {
  dokumenty(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...DokumentyParts
  }
}
    ${DokumentyPartsFragmentDoc}`;
export const DokumentyConnectionDocument = gql`
    query dokumentyConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: DokumentyFilter) {
  dokumentyConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...DokumentyParts
      }
    }
  }
}
    ${DokumentyPartsFragmentDoc}`;
export const ZarzadDocument = gql`
    query zarzad($relativePath: String!) {
  zarzad(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...ZarzadParts
  }
}
    ${ZarzadPartsFragmentDoc}`;
export const ZarzadConnectionDocument = gql`
    query zarzadConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: ZarzadFilter) {
  zarzadConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...ZarzadParts
      }
    }
  }
}
    ${ZarzadPartsFragmentDoc}`;
export const DzialaniaDocument = gql`
    query dzialania($relativePath: String!) {
  dzialania(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...DzialaniaParts
  }
}
    ${DzialaniaPartsFragmentDoc}`;
export const DzialaniaConnectionDocument = gql`
    query dzialaniaConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: DzialaniaFilter) {
  dzialaniaConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...DzialaniaParts
      }
    }
  }
}
    ${DzialaniaPartsFragmentDoc}`;
export const StronaDocument = gql`
    query strona($relativePath: String!) {
  strona(relativePath: $relativePath) {
    ... on Document {
      _sys {
        filename
        basename
        hasReferences
        breadcrumbs
        path
        relativePath
        extension
      }
      id
    }
    ...StronaParts
  }
}
    ${StronaPartsFragmentDoc}`;
export const StronaConnectionDocument = gql`
    query stronaConnection($before: String, $after: String, $first: Float, $last: Float, $sort: String, $filter: StronaFilter) {
  stronaConnection(
    before: $before
    after: $after
    first: $first
    last: $last
    sort: $sort
    filter: $filter
  ) {
    pageInfo {
      hasPreviousPage
      hasNextPage
      startCursor
      endCursor
    }
    totalCount
    edges {
      cursor
      node {
        ... on Document {
          _sys {
            filename
            basename
            hasReferences
            breadcrumbs
            path
            relativePath
            extension
          }
          id
        }
        ...StronaParts
      }
    }
  }
}
    ${StronaPartsFragmentDoc}`;
export function getSdk(requester) {
  return {
    aktualnosci(variables, options) {
      return requester(AktualnosciDocument, variables, options);
    },
    aktualnosciConnection(variables, options) {
      return requester(AktualnosciConnectionDocument, variables, options);
    },
    kalendarz(variables, options) {
      return requester(KalendarzDocument, variables, options);
    },
    kalendarzConnection(variables, options) {
      return requester(KalendarzConnectionDocument, variables, options);
    },
    galeria(variables, options) {
      return requester(GaleriaDocument, variables, options);
    },
    galeriaConnection(variables, options) {
      return requester(GaleriaConnectionDocument, variables, options);
    },
    dokumenty(variables, options) {
      return requester(DokumentyDocument, variables, options);
    },
    dokumentyConnection(variables, options) {
      return requester(DokumentyConnectionDocument, variables, options);
    },
    zarzad(variables, options) {
      return requester(ZarzadDocument, variables, options);
    },
    zarzadConnection(variables, options) {
      return requester(ZarzadConnectionDocument, variables, options);
    },
    dzialania(variables, options) {
      return requester(DzialaniaDocument, variables, options);
    },
    dzialaniaConnection(variables, options) {
      return requester(DzialaniaConnectionDocument, variables, options);
    },
    strona(variables, options) {
      return requester(StronaDocument, variables, options);
    },
    stronaConnection(variables, options) {
      return requester(StronaConnectionDocument, variables, options);
    }
  };
}
import { createClient } from "tinacms/dist/client";
const generateRequester = (client) => {
  const requester = async (doc, vars, options) => {
    let url = client.apiUrl;
    if (options?.branch) {
      const index = client.apiUrl.lastIndexOf("/");
      url = client.apiUrl.substring(0, index + 1) + options.branch;
    }
    const data = await client.request({
      query: doc,
      variables: vars,
      url
    }, options);
    return { data: data?.data, errors: data?.errors, query: doc, variables: vars || {} };
  };
  return requester;
};
export const ExperimentalGetTinaClient = () => getSdk(
  generateRequester(
    createClient({
      url: "https://content.tinajs.io/4.1/content/58c8e337-68ae-496e-8906-02342256e45e/github/main",
      queries
    })
  )
);
export const queries = (client) => {
  const requester = generateRequester(client);
  return getSdk(requester);
};
