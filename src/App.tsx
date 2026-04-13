import { Suspense } from "react";
import { ChevronDown, Cpu, Activity, Workflow, ShieldCheck, Settings, Layers, Zap } from "lucide-react";
import { Button } from "./components/ui/button";
import ThreeScene from "./components/ThreeScene";
import FloatingPortal from "./components/FloatingPortal";
import Atmosphere from "./components/Atmosphere";

export default function App() {
  return (
    <div className="bg-[#050505] text-white">
      <ThreeScene>
        {/* 滚动交互层 - 渲染在 3D 画布之上的 HTML */}
        <div className="relative z-30 pointer-events-none">
          {/* 第一屏：自动化愿景 */}
          <section className="h-screen flex items-center px-8 md:px-24 pointer-events-auto">
            <div className="max-w-2xl">
              <Badge className="mb-6 bg-brand-primary/20 text-brand-primary border-brand-primary/30">Industry 4.0 Ready</Badge>
              <h1 className="text-6xl md:text-8xl font-bold font-display mb-8 leading-[0.9]">
                AUTONEXUS <br />
                <span className="text-gradient">INTELLIGENCE</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed">
                重新定义工业效率。AutoNexus 提供全栈式智能自动化解决方案，将 AI 深度集成至生产线的每一个关节。
              </p>
              <div className="flex items-center gap-4 text-brand-primary animate-bounce">
                <ChevronDown className="w-6 h-6" />
                <span className="text-sm font-bold tracking-widest uppercase">向下滚动探索技术核心</span>
              </div>
            </div>
          </section>

          {/* 第二屏：精密控制揭秘 */}
          <section className="h-screen flex items-center px-8 md:px-24 pointer-events-auto">
            <div className="max-w-lg">
              <h2 className="text-4xl md:text-6xl font-bold font-display mb-8 text-brand-primary">微秒级响应</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                我们的核心控制系统采用分布式架构，确保在极高负载下依然保持微秒级的同步精度。透视内部，您将看到支撑这一切的精密伺服系统。
              </p>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="p-6 glass rounded-2xl text-left border-white/5">
                  <Activity className="w-6 h-6 text-brand-primary mb-3" />
                  <div className="text-xs text-muted-foreground uppercase mb-1">实时反馈</div>
                  <div className="text-2xl font-bold">Real-time</div>
                </div>
                <div className="p-6 glass rounded-2xl text-left border-white/5">
                  <Layers className="w-6 h-6 text-brand-primary mb-3" />
                  <div className="text-xs text-muted-foreground uppercase mb-1">模块化设计</div>
                  <div className="text-2xl font-bold">Modular</div>
                </div>
              </div>
            </div>
          </section>

          {/* 第三屏：全流程自动化 */}
          <section className="h-screen flex items-center px-8 md:px-24 pointer-events-auto">
            <div className="ml-auto max-w-xl text-right">
              <h2 className="text-4xl md:text-6xl font-bold font-display mb-8">无缝工作流集成</h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                从原材料入库到成品检测，AutoNexus 实现了全流程的数字化闭环。通过云端大脑，您的工厂将具备自我优化的能力。
              </p>
              <div className="space-y-6 flex flex-col items-end">
                {[
                  { icon: Workflow, text: "自适应生产路径规划" },
                  { icon: ShieldCheck, text: "预测性维护与故障预警" },
                  { icon: Settings, text: "一键式柔性生产切换" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <span className="text-lg font-medium">{item.text}</span>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-brand-primary" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 第四屏：未来工厂 */}
          <section className="h-screen flex items-center justify-center px-8 pointer-events-auto">
            <div className="text-center max-w-4xl">
              <h2 className="text-5xl md:text-8xl font-bold font-display mb-8">
                BUILD THE <br />
                <span className="text-gradient">FUTURE FACTORY</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-12">
                现在就加入自动化革命。与 AutoNexus 一起，开启工业 4.0 的新篇章。
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <Button size="lg" className="bg-brand-primary text-black font-bold h-16 px-14 rounded-full text-lg hover:scale-105 transition-transform">
                  咨询解决方案
                </Button>
                <Button size="lg" variant="outline" className="h-16 px-14 rounded-full border-white/20 text-lg hover:bg-white/5">
                  获取技术白皮书
                </Button>
              </div>
            </div>
          </section>
        </div>
      </ThreeScene>

      {/* 底部装饰 */}
      <div className="fixed bottom-10 left-10 z-40 hidden lg:block">
        <div className="flex items-center gap-4 text-[10px] font-mono text-muted-foreground tracking-widest uppercase">
          <div className="w-12 h-[1px] bg-muted-foreground/30" />
          <span>System_Status: Optimal</span>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${className}`}>
      {children}
    </span>
  );
}
