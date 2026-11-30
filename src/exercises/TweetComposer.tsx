import { useState } from 'react';

function TweetComposer() {
  const [text, setText] = useState('');
  const [lastPost, setLastPost] = useState('');

  const color = text.length > 140 ? 'red' : 'orange';

  const handlePost = () => {
    setLastPost(text);
    setText('');
  };

  return (
    <div className="w-96 rounded-xl bg-gray-50 p-6 text-left shadow-md">
      <h1 className="mb-4 text-center text-2xl font-bold text-gray-800">Tweet Composer</h1>
      <textarea
        className="h-28 w-full resize-none rounded-lg border border-gray-300 bg-white p-3 text-gray-800 focus:border-indigo-500 focus:outline-none"
        placeholder="What's happening?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p className="mb-3 text-right text-sm font-medium" style={{ color: color }}>
        {text.length}/140 Characters
      </p>
      <p className="mb-4 break-words rounded-lg bg-white p-3 text-sm text-gray-700 border border-gray-200">
        <span className="font-semibold">PREVIEW:</span> {text.toUpperCase()}
      </p>
      <button
        type="button"
        className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        disabled={text.length === 0 || text.length > 140}
        onClick={handlePost}
      >
        Post
      </button>
      <p className="mt-4 break-words text-sm text-gray-700">
        <span className="font-semibold">Last post:</span> {lastPost}
      </p>
    </div>
  );
}

export default TweetComposer;
