import { useState } from 'react';
import { PasswordInput, Button, Stack, Text, Alert } from '@mantine/core';
import { ShieldCheck, Lock, AlertCircle } from 'lucide-react';
import { deriveKey, decryptContent } from '@/features/blog/crypto/diary-crypto.ts';
import { getSalt, saveKey } from '@/features/blog/crypto/key-store.ts';
import type { DiaryEntry } from '@/features/blog/blog.store.ts';

// ─── Create Passphrase Modal ──────────────────────────────────────────────────

interface CreatePassphraseModalProps {
  onSuccess: () => void;
  onClose: () => void;
}

export const CreatePassphraseModal = ({ onSuccess, onClose }: CreatePassphraseModalProps) => {
  const [passphrase, setPassphrase] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (passphrase.length < 6) { setError('Passphrase phải có ít nhất 6 ký tự'); return; }
    if (passphrase !== confirm) { setError('Passphrase không khớp'); return; }
    setLoading(true);
    try {
      const salt = getSalt();
      const key = await deriveKey(passphrase, salt);
      saveKey(key);
      onSuccess();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack gap={'md'}>
      <div className={'flex items-center gap-2 text-primary-600 dark:text-primary-400'}>
        <ShieldCheck className={'h-5 w-5'} />
        <Text fw={600} size={'sm'}>Tạo Diary Passphrase</Text>
      </div>
      <Text size={'xs'} c={'dimmed'}>
        Passphrase này dùng để mã hóa nội dung riêng tư. Khác với mật khẩu đăng nhập và chỉ
        tồn tại trong phiên làm việc. Hãy ghi nhớ vì không thể khôi phục nếu quên.
      </Text>
      {error && (
        <Alert icon={<AlertCircle size={14} />} color={'red'} variant={'light'} p={'xs'}>
          <Text size={'xs'}>{error}</Text>
        </Alert>
      )}
      <PasswordInput
        label={'Diary Passphrase'}
        placeholder={'Nhập passphrase...'}
        value={passphrase}
        onChange={(e) => { setPassphrase(e.target.value); setError(''); }}
      />
      <PasswordInput
        label={'Xác nhận passphrase'}
        placeholder={'Nhập lại passphrase...'}
        value={confirm}
        onChange={(e) => { setConfirm(e.target.value); setError(''); }}
      />
      <div className={'flex gap-2 justify-end'}>
        <Button variant={'subtle'} size={'sm'} onClick={onClose}>Hủy</Button>
        <Button size={'sm'} onClick={handleCreate} loading={loading} disabled={!passphrase || !confirm}>
          Xác nhận
        </Button>
      </div>
    </Stack>
  );
};

// ─── Unlock Modal ─────────────────────────────────────────────────────────────

interface UnlockModalProps {
  sampleEntry: DiaryEntry;
  onSuccess: () => void;
  onClose: () => void;
}

export const UnlockModal = ({ sampleEntry, onSuccess, onClose }: UnlockModalProps) => {
  const [passphrase, setPassphrase] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUnlock = async () => {
    if (!passphrase) return;
    setLoading(true);
    setError('');
    try {
      const salt = getSalt();
      const key = await deriveKey(passphrase, salt);
      // Verify: try to decrypt the sample entry — throws on wrong passphrase
      if (sampleEntry.contentIv) {
        await decryptContent(sampleEntry.content, sampleEntry.contentIv, key);
      }
      saveKey(key);
      onSuccess();
    } catch {
      setError('Passphrase không đúng. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack gap={'md'}>
      <div className={'flex items-center gap-2 text-amber-600 dark:text-amber-400'}>
        <Lock className={'h-5 w-5'} />
        <Text fw={600} size={'sm'}>Mở khóa Nhật Ký Riêng Tư</Text>
      </div>
      <Text size={'xs'} c={'dimmed'}>
        Nhập Diary Passphrase để giải mã và xem nội dung riêng tư.
      </Text>
      {error && (
        <Alert icon={<AlertCircle size={14} />} color={'red'} variant={'light'} p={'xs'}>
          <Text size={'xs'}>{error}</Text>
        </Alert>
      )}
      <PasswordInput
        label={'Diary Passphrase'}
        placeholder={'Nhập passphrase...'}
        value={passphrase}
        onChange={(e) => { setPassphrase(e.target.value); setError(''); }}
        onKeyDown={(e) => { if (e.key === 'Enter') void handleUnlock(); }}
        autoFocus
      />
      <div className={'flex gap-2 justify-end'}>
        <Button variant={'subtle'} size={'sm'} onClick={onClose}>Hủy</Button>
        <Button size={'sm'} onClick={handleUnlock} loading={loading} disabled={!passphrase}>
          Mở khóa
        </Button>
      </div>
    </Stack>
  );
};
