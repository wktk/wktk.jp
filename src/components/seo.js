import React from "react"
import PropTypes from "prop-types"
import { useStaticQuery, graphql } from "gatsby"
import { getSrc } from "gatsby-plugin-image"

function Seo({ description, lang, meta, keywords, title, ogimage }) {
  const data = useStaticQuery(detailsQuery)
  const { siteMetadata } = data.site
  const metaDescription = description || siteMetadata.description
  const image = `${siteMetadata.siteUrl}${ogimage ? ogimage : getSrc(data.avatar)}`
  const metas = [
    {
      name: `description`,
      content: metaDescription,
    },
    {
      property: `og:title`,
      content: title,
    },
    {
      property: `og:description`,
      content: metaDescription,
    },
    {
      property: `og:type`,
      content: `website`,
    },
    {
      name: `twitter:card`,
      content: `summary_large_image`,
    },
    {
      name: `twitter:creator`,
      content: siteMetadata.author,
    },
    {
      name: `twitter:site`,
      content: siteMetadata.author,
    },
    {
      name: `author`,
      content: siteMetadata.author,
    },
    {
      name: `twitter:title`,
      content: title,
    },
    {
      name: `twitter:description`,
      content: metaDescription,
    },
    {
      property: `og:image`,
      content: image,
    },
    {
      name: `thumbnail`,
      content: image,
    },
  ]
    .concat(
      keywords.length > 0
        ? {
            name: `keywords`,
            content: keywords.join(`, `),
          }
        : []
    )
    .concat(meta)

  return (
    <>
      <html lang={lang} />
      <title>{`${title} | ${siteMetadata.title}`}</title>
      {metas.map(m => (
        <meta key={m.name || m.property} {...m} />
      ))}
      <link
        rel="alternate"
        type="application/rss+xml"
        href={siteMetadata.siteUrl + "/rss.xml"}
        title="RSS2.0"
      />
    </>
  )
}

Seo.defaultProps = {
  lang: `ja`,
  meta: [],
  keywords: [],
}

Seo.propTypes = {
  description: PropTypes.string,
  lang: PropTypes.string,
  meta: PropTypes.array,
  keywords: PropTypes.arrayOf(PropTypes.string),
  title: PropTypes.string.isRequired,
  ogimage: PropTypes.string,
}

export default Seo

const detailsQuery = graphql`
  query DefaultSEOQuery {
    avatar: file(absolutePath: { regex: "/profile-pic.jpg/" }) {
      childImageSharp {
        gatsbyImageData(layout: FIXED, width: 400, height: 400)
      }
    }
    site {
      siteMetadata {
        title
        description
        author
        siteUrl
      }
    }
  }
`
