import { contacts, ContactLink } from '../../components/Contacts';

export default function LinksPage() {
  return (
    <>
      <div className="eyebrow">Links</div>
      <h1>링크와 연락처</h1>
      <ul className="link-list">
        {contacts.map(contact => <li key={contact.name}><ContactLink contact={contact} /></li>)}
      </ul>
    </>
  );
}
