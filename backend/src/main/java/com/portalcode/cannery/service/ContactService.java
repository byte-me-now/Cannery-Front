package com.portalcode.cannery.service;

import com.portalcode.cannery.web.request.ContactRequest;
import com.portalcode.cannery.web.response.ContactInfoResponse;

public interface ContactService {

    void save(ContactRequest request);

    ContactInfoResponse getContactInfo();

}
