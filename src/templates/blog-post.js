import React from "react"
import { Link, graphql } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"
import AdSense from "../components/adsense"
import PostMeta from "../components/post-meta"
import {
  XShareButton,
  LineShareButton,
  EmailShareButton,
  FacebookShareButton,
  HatenaShareButton,
  XLegacyIcon,
  LineLegacyIcon,
  EmailLegacyIcon,
  FacebookLegacyIcon,
  HatenaLegacyIcon,
} from 'react-share'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons"

class BlogPostTemplate extends React.Component {
  componentDidMount() {
    if (window.twttr && window.twttr.widgets && typeof window.twttr.widgets.load === 'function') {
      window.twttr.widgets.load()
    }
  }

  render() {
    const post = this.props.data.markdownRemark
    const siteTitle = this.props.data.site.siteMetadata.title
    const { previous, next } = this.props.pageContext

    const copy = async () => {
      const text = `${post.frontmatter.title}\n${this.props.location.href}`
      try {
        await navigator.clipboard.writeText(text)
        this.setState({ copied: true })
        setTimeout(() => this.setState({ copied: false }), 2000)
      } catch (err) {
        console.error('Failed to copy: ', err)
      }
    }

    return (
      <Layout location={this.props.location} title={siteTitle} className="blog-post">
        <article itemScope itemType="https://schema.org/BlogPosting">
          <h1 itemProp="headline">{post.frontmatter.title}</h1>
          <PostMeta post={post}/>
          <div itemProp="articleBody" dangerouslySetInnerHTML={{ __html: post.html }} />
        </article>
        <div id="share">
          <ul>
          <li>
            <XShareButton url={this.props.location.href} text={`${post.frontmatter.title} | ${siteTitle}`} via="wk">
              <XLegacyIcon size={32} round />
            </XShareButton>
          </li>
          <li>
            <HatenaShareButton url={this.props.location.href} shareTitle={`${post.frontmatter.title} | ${siteTitle}`}>
              <HatenaLegacyIcon size={32} round />
            </HatenaShareButton>
          </li>
          <li>
            <FacebookShareButton url={this.props.location.href}>
              <FacebookLegacyIcon size={32} round />
            </FacebookShareButton>
          </li>
          <li>
            <LineShareButton url={this.props.location.href} text={`${post.frontmatter.title} | ${siteTitle}`}>
              <LineLegacyIcon size={32} round />
            </LineShareButton>
          </li>
          <li>
            <EmailShareButton url={this.props.location.href} subject={`${post.frontmatter.title} | ${siteTitle}`}>
              <EmailLegacyIcon size={32} round />
            </EmailShareButton>
          </li>
          <li>
            <div style={{
              display: 'inline-block',
              width: '32px',
              height: '32px',
              cursor: 'pointer',
              backgroundColor: this.state?.copied ? '#6c6' : '#888',
              borderRadius: '50%',
              textAlign: 'center',
              lineHeight: '32px'
            }}>
              <FontAwesomeIcon icon={this.state?.copied ? faCheck : faCopy} onClick={copy} color="white" />
            </div>
          </li>
        </ul>

        <small>記事の内容を引用・参考にする際は参考文献として記載いただくようお願いします。</small>
        </div>

        <ul id="after-post-nav">
          <li>
            {previous && (
              <Link to={previous.fields.slug} rel="prev">
                ← {previous.frontmatter.title}
              </Link>
            )}
          </li>
          <li>
            {next && (
              <Link to={next.fields.slug} rel="next">
                {next.frontmatter.title} →
              </Link>
            )}
          </li>
        </ul>
        <AdSense />
      </Layout>
    )
  }
}

export default BlogPostTemplate

export const Head = ({ data }) => {
  const post = data.markdownRemark
  return (
    <Seo
      title={post.frontmatter.title}
      description={post.frontmatter.description || post.excerpt}
      ogimage={post.frontmatter.ogimage}
    />
  )
}

export const pageQuery = graphql`
  query BlogPostBySlug($slug: String!) {
    site {
      siteMetadata {
        title
        author
      }
    }
    markdownRemark(fields: { slug: { eq: $slug } }) {
      id
      excerpt(truncate: true)
      html
      frontmatter {
        title
        description
        tags
        ogimage
      }
      fields {
        localdate
        updatedDate
      }
    }
  }
`
