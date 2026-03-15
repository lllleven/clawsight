import Link from "next/link"

const footerLinks = {
  产品: [
    { name: "ProBook", href: "#" },
    { name: "ProBook Air", href: "#" },
    { name: "Pro Display", href: "#" },
    { name: "配件", href: "#" },
  ],
  服务: [
    { name: "换购计划", href: "#" },
    { name: "分期付款", href: "#" },
    { name: "教育优惠", href: "#" },
    { name: "企业商务", href: "#" },
  ],
  支持: [
    { name: "服务与维修", href: "#" },
    { name: "保修状态", href: "#" },
    { name: "联系我们", href: "#" },
    { name: "社区论坛", href: "#" },
  ],
  关于: [
    { name: "公司简介", href: "#" },
    { name: "新闻与活动", href: "#" },
    { name: "环境责任", href: "#" },
    { name: "隐私政策", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-foreground mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-foreground flex items-center justify-center">
              <span className="text-background text-xs font-bold">P</span>
            </div>
            <span className="text-sm text-muted-foreground">
              ProBook Inc. 保留所有权利
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              隐私政策
            </Link>
            <Link
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              使用条款
            </Link>
            <Link
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              网站地图
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
