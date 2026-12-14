import { CheckCircle, Send } from "lucide-react";
import { useState } from "react";

interface ContactMessage {
    id: string;
    sender: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    date: string;
    unread: boolean;
}

interface AdminContactMessagesViewProps {
    messages: ContactMessage[];
    onToggleRead: (id: string, unread: boolean) => void;
}

const AdminContactMessagesView = ({ messages, onToggleRead }: AdminContactMessagesViewProps) => {
    const [selectedMsgId, setSelectedMsgId] = useState(messages[0]?.id || null);
    const [replyText, setReplyText] = useState('');
    const [replySent, setReplySent] = useState(false);

    const activeMessage = messages.find(m => m.id === selectedMsgId) || messages[0];

    const handleSelectMessage = (msg: any) => {
        setSelectedMsgId(msg.id);
        setReplySent(false);
        setReplyText('');
        if (msg.unread) {
            onToggleRead(msg.id, false);
        }
    };

    const handleSendReply = (e: any) => {
        e.preventDefault();
        if (!replyText.trim()) return;
        setReplySent(true);
        setReplyText('');
    };

    return (
        <div className="space-y-6">
            <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-primary">
                    Client Correspondence
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-foreground">
                    Contact Messages
                </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Message List */}
                <div className="lg:col-span-5 rounded-sm border divide-y bg-surface border-border divide-border">
                    {messages.map((msg) => {
                        const isSelected = activeMessage?.id === msg.id;

                        return (
                            <div
                                key={msg.id}
                                onClick={() => handleSelectMessage(msg)}
                                className={`p-4 cursor-pointer transition-colors ${isSelected
                                        ? 'bg-secondary border-l-2 border-l-primary'
                                        : 'hover:bg-surface-secondary'
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-bold flex items-center gap-2 text-foreground">
                                        {msg.unread && (
                                            <span className="w-2 h-2 rounded-full bg-primary" />
                                        )}
                                        {msg.sender}
                                    </span>
                                    <span className="text-[10px] font-mono text-muted">
                                        {msg.date}
                                    </span>
                                </div>

                                <div className="text-xs font-medium text-primary line-clamp-1">
                                    {msg.subject}
                                </div>

                                <p className="text-[11px] text-muted line-clamp-2 mt-1">
                                    {msg.message}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Message Reader & Quick Reply */}
                {activeMessage && (
                    <div className="lg:col-span-7 p-6 rounded-sm border flex flex-col justify-between space-y-6 bg-surface border-border shadow-sm">
                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border">
                                <div>
                                    <span className="text-[10px] font-mono uppercase text-muted">
                                        {activeMessage.id}
                                    </span>
                                    <h3 className="font-serif text-xl font-bold text-foreground">
                                        {activeMessage.subject}
                                    </h3>
                                </div>

                                <button
                                    onClick={() => onToggleRead(activeMessage.id, !activeMessage.unread)}
                                    className="text-[11px] font-semibold px-3 py-1.5 rounded-sm border w-fit border-border hover:bg-surface-secondary text-foreground"
                                >
                                    Mark as {activeMessage.unread ? 'Read' : 'Unread'}
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-4 text-xs text-muted">
                                <span>
                                    <strong className="text-foreground">From:</strong>{' '}
                                    {activeMessage.sender} ({activeMessage.email})
                                </span>
                                <span>
                                    <strong className="text-foreground">Phone:</strong>{' '}
                                    {activeMessage.phone}
                                </span>
                            </div>

                            <div className="p-4 rounded-sm border text-xs leading-relaxed bg-surface-secondary border-border text-foreground">
                                {activeMessage.message}
                            </div>
                        </div>

                        {/* Reply Composer */}
                        <form
                            onSubmit={handleSendReply}
                            className="pt-4 border-t border-border space-y-3"
                        >
                            <label className="block text-xs font-semibold text-foreground">
                                Direct Studio Response
                            </label>

                            {replySent && (
                                <div className="p-2.5 rounded-sm bg-success/10 border border-success/30 text-success text-xs flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4" />
                                    Reply dispatched to {activeMessage.email}.
                                </div>
                            )}

                            <textarea
                                rows={3}
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                placeholder={`Write response to ${activeMessage.sender}...`}
                                className="w-full text-xs p-3 rounded-sm border focus:outline-none focus:border-primary bg-surface-secondary border-border text-foreground placeholder:text-muted-foreground"
                            />

                            <button
                                type="submit"
                                className="bg-primary hover:bg-accent text-primary-foreground text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-sm inline-flex items-center gap-2"
                            >
                                <Send className="w-3.5 h-3.5" /> Send Reply
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminContactMessagesView
