# wktk.jp

https://wktk.jp/

Built with [Hugo](https://gohugo.io/). Building needs Hugo and Go (Go fetches the icon modules); CI uses the Hugo version in `.github/scripts/install-hugo.sh` and the Go version in `go.mod`.

```sh
hugo server   # preview at http://localhost:1313/
make new      # create today's draft post in content/blog/
```

Pushing to master deploys to Firebase Hosting, and pull requests get a preview channel.
