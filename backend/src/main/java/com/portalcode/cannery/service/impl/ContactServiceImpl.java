package com.portalcode.cannery.service.impl;

import com.portalcode.cannery.persistence.model.ContactMessage;
import com.portalcode.cannery.persistence.repository.ContactMessageRepository;
import com.portalcode.cannery.service.ContactService;
import com.portalcode.cannery.web.request.ContactRequest;
import com.portalcode.cannery.web.response.ContactInfoResponse;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class ContactServiceImpl implements ContactService {

    private static final String CONTACT_PHONE = "+380 63 466 35 48";
    private static final String CONTACT_TELEGRAM = "@Dmitry_Evdokimov140";

    private final ContactMessageRepository contactMessageRepository;

    public ContactServiceImpl(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @Override
    public void save(ContactRequest request) {
        ContactMessage message = new ContactMessage();
        message.setName(request.name());
        message.setEmail(request.email());
        message.setSubject(request.subject());
        message.setMessage(request.message());
        contactMessageRepository.save(message);
    }

    @Override
    @Cacheable("contacts")
    @Transactional(readOnly = true)
    public ContactInfoResponse getContactInfo() {
        return new ContactInfoResponse(
                CONTACT_PHONE,
                CONTACT_TELEGRAM
        );
    }

}
