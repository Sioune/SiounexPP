import React, { useState } from 'react';
import { Lead } from '../types';
import { Mail, Briefcase, Building, Send, CheckCircle } from 'lucide-react';

interface ContactFormProps {
  onAddLead: (lead: Omit<Lead, 'id' | 'date' | 'status'>) => void;
  defaultTopic?: '猎头用工' | '企业AI合作' | '产品体验咨询' | '其他';
  onClose?: () => void;
}

export default function ContactForm({ onAddLead, defaultTopic = '企业AI合作', onClose }: ContactFormProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<Lead['topic']>(defaultTopic);
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    onAddLead({
      name,
      company: company || '个人咨询',
      email,
      topic,
      message,
      notes: ''
    });

    setIsSubmitted(true);
    setTimeout(() => {
      if (onClose) onClose();
    }, 2500);
  };

  return (
    <div id="contact-form-container" className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden max-w-xl w-full mx-auto p-6 md:p-8">
      {isSubmitted ? (
        <div id="submission-success-view" className="text-center py-12 flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-2 animate-bounce">
            <CheckCircle size={36} />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">线索递交成功！</h3>
          <p className="text-gray-500 max-w-sm text-sm md:text-base">
            感谢您的关注，您的信息已同步至赵元章 (Siounex) 的**智能管理控制台**。我会在第一时间查阅并回复您。
          </p>
          <p className="text-xs text-gray-400 mt-2">
            （您现在可以前往顶部的 [Admin控制台] - [线索管理] 查看并回复您刚刚提交的信息！）
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Mail className="text-indigo-600" size={22} />
              联系赵元章 (Siounex)
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              合作交流、猎头沟通、产品体验，立即建立数字连接
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-gray-700">您的姓名 *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="赵经理"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-gray-700">公司/机构名称</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Building size={14} />
                </span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="某知名智能科技公司"
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-gray-700">联系邮箱 *</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Mail size={14} />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-gray-700">沟通主题 *</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Briefcase size={14} />
                </span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as Lead['topic'])}
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                >
                  <option value="企业AI合作">企业 AI 业务合作</option>
                  <option value="猎头用工">猎头招聘 / 核心岗位邀请</option>
                  <option value="产品体验咨询">体验智能产品 / 系统咨询</option>
                  <option value="其他">其他综合事务</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-gray-700">您的具体诉求 / 信息内容 *</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="请输入您的具体商务诉求，例如：期望就智能调度平台进行深度技术探讨，或有具体的岗位需求..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                取消
              </button>
            )}
            <button
              type="submit"
              className="flex-1 md:flex-none ml-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-sm hover:shadow transition"
            >
              <Send size={14} />
              发送信息 & 登记控制台
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
